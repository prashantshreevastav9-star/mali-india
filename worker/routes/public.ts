import { PRODUCTS } from '../../src/data/products';
import { getIstDateIso, isSlotPassedForDate, TIME_SLOTS } from '../../src/utils/dates';
import { calculateShippingQuote, type ShippingCartEntry } from '../../src/utils/shipping';
import {
  isValidAddressText,
  isValidIndianPincode,
  isValidPersonName,
  validateUpiUtrInput,
} from '../../src/utils/validation';
import { checkRateLimit, ensureSchema, generateServerRef } from '../db';
import { getGmbSummary } from '../gmb';
import {
  consumeFormNonce,
  isUpiUtrAlreadyUsed,
  verifyFormSubmissionGuard,
} from '../guard';
import { getSocialStats } from '../instagram';
import {
  cleanMultiline,
  cleanText,
  errorResponse,
  jsonResponse,
  normalizePhoneLast10,
  parseJsonBody,
} from '../http';
import { sendStructuredTelegramAlert } from '../notify';
import { DEFAULT_PAYMENT_CONFIG, getPaymentConfig } from '../payment';
import { verifyPaymentWithConfiguredProvider } from '../verifier';
import type {
  BookingRecord,
  Env,
  OrderItemSnapshot,
  OrderRecord,
  PublicReviewItem,
  ReviewRecord,
} from '../types';

// Each 2-hour consultation window handles up to 6 x 15-min calls cleanly
const MAX_ACTIVE_BOOKINGS_PER_SLOT = 6;

const PRODUCT_BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]));

export async function handleHealth(env: Env): Promise<Response> {
  let dbReady = false;
  let dbHasInstagramToken = false;
  let dbHasGmbKey = false;
  if (env.DB) {
    try {
      await ensureSchema(env.DB);
      dbReady = true;
      const [igRow, gmbRow] = await Promise.all([
        env.DB.prepare(`SELECT ig_access_token FROM social_stats WHERE id = 'instagram' LIMIT 1`)
          .first<{ ig_access_token?: string }>()
          .catch(() => null),
        env.DB.prepare(`SELECT api_key FROM gmb_settings WHERE id = 'singleton' LIMIT 1`)
          .first<{ api_key?: string }>()
          .catch(() => null),
      ]);
      dbHasInstagramToken = Boolean(igRow?.ig_access_token?.trim());
      dbHasGmbKey = Boolean(gmbRow?.api_key?.trim());
    } catch {
      dbReady = false;
    }
  }

  return jsonResponse({
    ok: true,
    service: 'mali-india-worker',
    databaseConnected: dbReady,
    adminConfigured: Boolean(env.ADMIN_PASSWORD?.trim()),
    telegramConfigured: Boolean(env.TELEGRAM_BOT_TOKEN?.trim() && env.TELEGRAM_CHAT_ID?.trim()),
    gmbConfigured: Boolean(
      (env.GOOGLE_PLACES_API_KEY?.trim() || dbHasGmbKey) && env.GMB_PLACE_ID?.trim()
    ),
    gmbReviewConfigured: Boolean(env.GMB_REVIEW_URL?.trim() || env.GMB_PLACE_ID?.trim()),
    instagramConfigured: Boolean(env.INSTAGRAM_ACCESS_TOKEN?.trim() || dbHasInstagramToken),
    timestamp: new Date().toISOString(),
  });
}

interface GuardedBodyResult<T> {
  ok: true;
  body: T;
  nonceKey: string | null;
}

type GuardedBodyError = {
  ok: false;
  response: Response;
};

/**
 * Applies rate limiting, JSON parsing, origin/honeypot checks, and HMAC form-token validation uniformly.
 */
async function parseAndGuardSubmission<T extends Record<string, unknown>>(
  request: Request,
  env: Env,
  bucket: string,
  limit: number,
  windowMs: number,
  rateLimitMsg: (retryAfterSec: number) => string
): Promise<GuardedBodyResult<T> | GuardedBodyError> {
  const rl = await checkRateLimit(env.DB, bucket, request, limit, windowMs);
  if (!rl.allowed) {
    return { ok: false, response: errorResponse(rateLimitMsg(rl.retryAfterSec), 429) };
  }

  const body = await parseJsonBody<T>(request);
  if (!body || typeof body !== 'object') {
    return { ok: false, response: errorResponse('Invalid JSON payload.') };
  }

  const guard = await verifyFormSubmissionGuard(request, env, body);
  if (!guard.ok) {
    return {
      ok: false,
      response: errorResponse(guard.error, guard.status, { code: guard.code }),
    };
  }

  return { ok: true, body, nonceKey: guard.nonceKey };
}

interface CreateOrderInput extends Record<string, unknown> {
  customerName?: unknown;
  phone?: unknown;
  address?: unknown;
  city?: unknown;
  stateName?: unknown;
  pincode?: unknown;
  paymentMode?: unknown;
  upiApp?: unknown;
  upiUtr?: unknown;
  items?: Array<{ productId?: unknown; quantity?: unknown }>;
}

export async function handleCreateOrder(
  request: Request,
  env: Env,
  ctx: ExecutionContext
): Promise<Response> {
  const guarded = await parseAndGuardSubmission<CreateOrderInput>(
    request,
    env,
    'order',
    5,
    15 * 60 * 1000,
    (sec) => `Too many order attempts from this network. Please retry in ${sec}s.`
  );
  if (!guarded.ok) return guarded.response;
  const { body, nonceKey } = guarded;

  const customerName = cleanText(body.customerName, 100);
  const phone = normalizePhoneLast10(body.phone, true);
  const address = cleanText(body.address, 240);
  const city = cleanText(body.city, 80);
  const stateName = cleanText(body.stateName, 80);
  const pincode = cleanText(body.pincode, 6);
  const paymentModeRaw = cleanText(body.paymentMode, 60);
  const upiApp = cleanText(body.upiApp, 30) || null;
  const utrCheck = validateUpiUtrInput(body.upiUtr);

  if (!isValidPersonName(customerName)) {
    return errorResponse('Please enter your genuine full name (at least 2 letters).');
  }
  if (!phone) return errorResponse('Please enter a genuine 10-digit Indian mobile number.');
  if (!isValidAddressText(address) || !city || !stateName) {
    return errorResponse('Please enter a complete house/street delivery address, city, and state.');
  }
  if (!isValidIndianPincode(pincode)) {
    return errorResponse('Please enter a valid 6-digit Indian pincode.');
  }
  if (!utrCheck.valid) {
    return errorResponse(utrCheck.reason || 'Please enter a valid 12-digit UPI UTR reference.');
  }
  const upiUtr = utrCheck.normalized;
  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 50) {
    return errorResponse('Order bag cannot be empty.');
  }

  const aggregated = new Map<string, number>();
  for (const raw of body.items) {
    const productId = cleanText(raw?.productId, 80);
    const qty = Number(raw?.quantity);
    if (!productId || !Number.isInteger(qty) || qty < 1 || qty > 50) {
      return errorResponse('Invalid product or quantity in bag.');
    }
    const nextQty = (aggregated.get(productId) ?? 0) + qty;
    if (nextQty > 50) return errorResponse('Maximum quantity per item is 50.');
    aggregated.set(productId, nextQty);
  }

  const snapshotItems: OrderItemSnapshot[] = [];
  const shippingItems: ShippingCartEntry[] = [];
  let subtotal = 0;
  let hasIndoreOnly = false;

  for (const [productId, quantity] of aggregated.entries()) {
    const product = PRODUCT_BY_ID.get(productId);
    if (!product) {
      return errorResponse(`Unknown catalog item: ${productId}`);
    }
    if (product.indoreOnly) hasIndoreOnly = true;
    subtotal += product.price * quantity;
    shippingItems.push({ product, quantity });
    snapshotItems.push({
      productId: product.id,
      name: product.name,
      shortName: product.shortName,
      unit: product.unit,
      price: product.price,
      quantity,
      indoreOnly: Boolean(product.indoreOnly),
    });
  }

  if (hasIndoreOnly && !pincode.startsWith('452')) {
    return errorResponse(
      'One or more items in your bag are available exclusively for Indore (452xxx) hand delivery.'
    );
  }

  const shipQuote = calculateShippingQuote({
    items: shippingItems,
    subtotal,
    location: { pincode, city, stateName, address },
    lang: 'en',
  });
  const shipping = shipQuote.finalShippingFee;
  const baseShipping = shipQuote.baseShippingFee;
  const total = subtotal + shipping;
  const itemsJson = JSON.stringify(snapshotItems);
  const now = new Date().toISOString();
  const orderId = generateServerRef('MI-ORD');

  let serverSaved = false;
  if (env.DB) {
    await ensureSchema(env.DB);

    // Idempotent duplicate guard: avoid duplicate order if user double-taps within 90s
    const duplicateCutoff = new Date(Date.now() - 90_000).toISOString();
    const recentDup = await env.DB.prepare(
      `SELECT id, created_at, status FROM orders
       WHERE phone = ? AND pincode = ? AND total = ? AND items_json = ? AND created_at >= ?
       ORDER BY created_at DESC LIMIT 1`
    )
      .bind(phone, pincode, total, itemsJson, duplicateCutoff)
      .first<{ id: string; created_at: string; status: string }>();

    if (recentDup) {
      return jsonResponse({
        ok: true,
        alreadyPlaced: true,
        serverSaved: true,
        order: {
          orderId: recentDup.id,
          customerName,
          phone,
          address,
          city: `${city}, ${stateName}`,
          pincode,
          paymentMethod: paymentModeRaw || 'UPI',
          upiApp: upiApp ?? undefined,
          upiUtr: upiUtr ?? undefined,
          items: snapshotItems,
          subtotal,
          shipping,
          baseShipping,
          total,
          status: recentDup.status,
          createdAt: recentDup.created_at,
        },
      });
    }

    if (upiUtr && (await isUpiUtrAlreadyUsed(env.DB, upiUtr))) {
      return errorResponse(
        'This UPI UTR reference number has already been used for an earlier order or booking. Please verify your latest transaction UTR.',
        409
      );
    }

    const dayCutoff = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const pendingRes = await env.DB.prepare(
      `SELECT COUNT(*) AS cnt FROM orders WHERE phone = ? AND status = 'pending' AND created_at >= ?`
    )
      .bind(phone, dayCutoff)
      .first<{ cnt: number }>();
    if (Number(pendingRes?.cnt ?? 0) >= 5) {
      return errorResponse(
        'Multiple pending orders already exist for this number today. Please confirm them on WhatsApp (+91 76102 32411) before placing another.',
        429
      );
    }

    const nonceAccepted = await consumeFormNonce(env.DB, nonceKey);
    if (!nonceAccepted) {
      return errorResponse('Security token already used. Please submit cleanly again.', 403, {
        code: 'FORM_TOKEN_USED',
      });
    }

    try {
      await env.DB.prepare(
        `INSERT INTO orders (
          id, customer_name, phone, address, city, state_name, pincode,
          payment_mode, upi_app, upi_utr, items_json, subtotal, shipping, total,
          status, admin_notes, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', '', ?, ?)`
      )
        .bind(
          orderId,
          customerName,
          phone,
          address,
          city,
          stateName,
          pincode,
          paymentModeRaw || 'UPI',
          upiApp,
          upiUtr,
          itemsJson,
          subtotal,
          shipping,
          total,
          now,
          now
        )
        .run();
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (/UNIQUE constraint/i.test(msg)) {
        return errorResponse(
          'This UPI UTR reference number has already been used for another order or booking.',
          409
        );
      }
      throw err;
    }
    serverSaved = true;
  }

  ctx.waitUntil(
    sendStructuredTelegramAlert(env, {
      title: '🌿 NAYA MALI INDIA ORDER',
      sections: [
        {
          fields: [
            { label: 'Order ID', value: orderId, code: true },
            { label: 'Total Amount', value: `₹${total}`, bold: true },
            {
              label: 'Shipping',
              value:
                shipping === 0
                  ? `FREE (Was ₹${baseShipping} • ₹699+ Offer • ${shipQuote.zoneLabel})`
                  : `₹${shipping} (${shipQuote.zoneLabel} • ${shipQuote.weightSlabLabel})`,
            },
            {
              label: 'Payment',
              value: `${paymentModeRaw || 'UPI'}${upiApp ? ` (${upiApp})` : ''}`,
            },
            upiUtr
              ? { label: 'UPI UTR (Verify in Bank/PhonePe)', value: upiUtr, code: true }
              : {
                  label: 'Payment Verification',
                  value: '⚠️ UTR NOT ENTERED — Confirm ₹Total in PhonePe/Bank App before Dispatch!',
                },
          ],
        },
        {
          heading: '🛒 Order Items',
          fields: snapshotItems.map((i) => ({
            value: `${i.shortName} × ${i.quantity} — ₹${i.price * i.quantity}`,
            bullet: true,
          })),
        },
        {
          heading: '📍 Customer & Delivery',
          fields: [
            { label: 'Name', value: customerName, bold: true },
            { label: 'Phone', value: phone, code: true },
            { label: 'Address', value: `${address}, ${city}, ${stateName} - ${pincode}` },
          ],
        },
      ],
      footer: serverSaved
        ? 'Saved in D1 Database • #/admin me status update karein'
        : 'Note: D1 Database not linked yet',
    })
  );

  return jsonResponse(
    {
      ok: true,
      serverSaved,
      order: {
        orderId,
        customerName,
        phone,
        address,
        city: `${city}, ${stateName}`,
        pincode,
        paymentMethod: paymentModeRaw || 'UPI',
        upiApp: upiApp ?? undefined,
        upiUtr: upiUtr ?? undefined,
        items: snapshotItems,
        subtotal,
        shipping,
        baseShipping,
        total,
        status: 'pending',
        createdAt: now,
      },
    },
    201
  );
}

export async function handleTrackOrder(request: Request, url: URL, env: Env): Promise<Response> {
  const rl = await checkRateLimit(env.DB, 'track', request, 30, 10 * 60 * 1000);
  if (!rl.allowed) {
    return errorResponse(
      `Too many tracking lookups. Please wait ${rl.retryAfterSec}s and try again.`,
      429
    );
  }

  const ref = cleanText(url.searchParams.get('ref'), 32).toUpperCase();
  const phone = normalizePhoneLast10(url.searchParams.get('phone'));

  if (!ref || !phone) {
    return errorResponse('Please enter both your Order ID (MI-ORD-...) and 10-digit Phone Number.');
  }

  if (!env.DB) {
    return errorResponse(
      'Order tracking database is not connected yet. Please message our WhatsApp desk with your Order ID.',
      503
    );
  }

  await ensureSchema(env.DB);
  const row = await env.DB.prepare(
    `SELECT * FROM orders WHERE UPPER(id) = ? AND phone = ? LIMIT 1`
  )
    .bind(ref, phone)
    .first<OrderRecord>();

  if (!row) {
    return errorResponse('No matching order found for this Order ID and phone number.', 404);
  }

  let items: OrderItemSnapshot[] = [];
  try {
    items = JSON.parse(row.items_json) as OrderItemSnapshot[];
  } catch {
    items = [];
  }

  return jsonResponse({
    ok: true,
    order: {
      orderId: row.id,
      customerName: row.customer_name,
      city: `${row.city}, ${row.state_name}`,
      pincode: row.pincode,
      paymentMode: row.payment_mode,
      upiApp: row.upi_app,
      items,
      subtotal: row.subtotal,
      shipping: row.shipping,
      total: row.total,
      status: row.status,
      trackingNote: row.admin_notes,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    },
  });
}

export async function handleBookedSlots(url: URL, env: Env): Promise<Response> {
  const date = cleanText(url.searchParams.get('date'), 20);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return errorResponse('Invalid date parameter (expected YYYY-MM-DD).');
  }

  if (!env.DB) {
    return jsonResponse({ ok: true, date, bookedSlots: [], databaseConnected: false });
  }

  await ensureSchema(env.DB);
  const res = await env.DB.prepare(
    `SELECT time_slot, COUNT(*) as cnt
     FROM bookings
     WHERE booking_date = ? AND status IN ('pending', 'confirmed')
     GROUP BY time_slot`
  )
    .bind(date)
    .all<{ time_slot: string; cnt: number }>();

  const bookedSlots = (res.results ?? [])
    .filter((r) => Number(r.cnt) >= MAX_ACTIVE_BOOKINGS_PER_SLOT)
    .map((r) => r.time_slot);

  return jsonResponse({ ok: true, date, bookedSlots, databaseConnected: true });
}

interface CreateBookingInput extends Record<string, unknown> {
  name?: unknown;
  city?: unknown;
  phone?: unknown;
  categories?: unknown;
  bookingDate?: unknown;
  dateLabel?: unknown;
  timeSlot?: unknown;
  issueNotes?: unknown;
  upiApp?: unknown;
  upiUtr?: unknown;
}

export async function handleCreateBooking(
  request: Request,
  env: Env,
  ctx: ExecutionContext
): Promise<Response> {
  const guarded = await parseAndGuardSubmission<CreateBookingInput>(
    request,
    env,
    'booking',
    5,
    15 * 60 * 1000,
    (sec) => `Too many booking attempts from this network. Please retry in ${sec}s.`
  );
  if (!guarded.ok) return guarded.response;
  const { body, nonceKey } = guarded;

  const name = cleanText(body.name, 100);
  const city = cleanText(body.city, 80);
  const phone = normalizePhoneLast10(body.phone, true);
  const bookingDate = cleanText(body.bookingDate, 20);
  const dateLabel = cleanText(body.dateLabel, 60) || bookingDate;
  const timeSlot = cleanText(body.timeSlot, 60);
  const issueNotes = cleanMultiline(body.issueNotes, 600);
  const upiApp = cleanText(body.upiApp, 30) || null;
  const utrCheck = validateUpiUtrInput(body.upiUtr);
  const categories = Array.isArray(body.categories)
    ? body.categories
        .map((c) => cleanText(c, 40))
        .filter(Boolean)
        .slice(0, 10)
    : [];

  if (!isValidPersonName(name) || !isValidPersonName(city)) {
    return errorResponse('Please enter your genuine full name and city.');
  }
  if (!phone) return errorResponse('Please enter a genuine 10-digit Indian WhatsApp number.');
  if (!utrCheck.valid) {
    return errorResponse(utrCheck.reason || 'Please enter a valid 12-digit UPI UTR reference.');
  }
  const upiUtr = utrCheck.normalized;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(bookingDate) || !timeSlot) {
    return errorResponse('Preferred consultation date and time slot are required.');
  }
  const todayIst = getIstDateIso(0);
  const maxBookableIst = getIstDateIso(14);
  if (bookingDate < todayIst || bookingDate > maxBookableIst) {
    return errorResponse('Please select a valid upcoming date within the next 14 days.');
  }
  if (!(TIME_SLOTS as readonly string[]).includes(timeSlot)) {
    return errorResponse('Please select one of the available consultation time slots.');
  }
  if (isSlotPassedForDate(bookingDate, timeSlot)) {
    return errorResponse(
      'This time window for today has already passed. Please choose an upcoming slot or date.',
      409,
      { code: 'SLOT_TAKEN' }
    );
  }
  if (categories.length === 0) {
    return errorResponse('Please select at least one plant category.');
  }

  const now = new Date().toISOString();
  const bookingId = generateServerRef('MI-CALL');
  let serverSaved = false;

  if (env.DB) {
    await ensureSchema(env.DB);

    // Same-phone idempotent guard: prevent accidental duplicate bookings for the exact same slot
    const existingOwn = await env.DB.prepare(
      `SELECT id, booking_date, date_label, time_slot, fee_inr, status, created_at
       FROM bookings
       WHERE phone = ? AND booking_date = ? AND time_slot = ? AND status IN ('pending', 'confirmed')
       LIMIT 1`
    )
      .bind(phone, bookingDate, timeSlot)
      .first<BookingRecord>();

    if (existingOwn) {
      return jsonResponse({
        ok: true,
        alreadyBooked: true,
        serverSaved: true,
        booking: {
          bookingId: existingOwn.id,
          bookingDate: existingOwn.booking_date,
          dateLabel: existingOwn.date_label,
          timeSlot: existingOwn.time_slot,
          feeInr: existingOwn.fee_inr,
          status: existingOwn.status,
          createdAt: existingOwn.created_at,
        },
      });
    }

    if (upiUtr && (await isUpiUtrAlreadyUsed(env.DB, upiUtr))) {
      return errorResponse(
        'This UPI UTR reference number has already been used for an earlier order or booking. Please verify your latest ₹99 payment UTR.',
        409
      );
    }

    const activeCountRow = await env.DB.prepare(
      `SELECT COUNT(*) AS cnt FROM bookings WHERE phone = ? AND booking_date >= ? AND status IN ('pending', 'confirmed')`
    )
      .bind(phone, todayIst)
      .first<{ cnt: number }>();
    if (Number(activeCountRow?.cnt ?? 0) >= 2) {
      return errorResponse(
        'You already have 2 active consultation slots reserved on this mobile number. Please contact WhatsApp (+91 76102 32411) if you need changes.',
        409
      );
    }

    const nonceAccepted = await consumeFormNonce(env.DB, nonceKey);
    if (!nonceAccepted) {
      return errorResponse('Security token already used. Please submit cleanly again.', 403, {
        code: 'FORM_TOKEN_USED',
      });
    }

    // Atomic conditional insert guarantees MAX_ACTIVE_BOOKINGS_PER_SLOT is never exceeded
    let insertRes: D1Result;
    try {
      insertRes = await env.DB.prepare(
        `INSERT INTO bookings (
          id, name, city, phone, categories_json, booking_date, date_label,
          time_slot, issue_notes, upi_app, upi_utr, fee_inr, status, admin_notes,
          created_at, updated_at
        )
        SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 99, 'pending', '', ?, ?
        WHERE (
          SELECT COUNT(*) FROM bookings
          WHERE booking_date = ? AND time_slot = ? AND status IN ('pending', 'confirmed')
        ) < ?`
      )
        .bind(
          bookingId,
          name,
          city,
          phone,
          JSON.stringify(categories),
          bookingDate,
          dateLabel,
          timeSlot,
          issueNotes,
          upiApp,
          upiUtr,
          now,
          now,
          bookingDate,
          timeSlot,
          MAX_ACTIVE_BOOKINGS_PER_SLOT
        )
        .run();
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (/UNIQUE constraint/i.test(msg)) {
        return errorResponse(
          'This UPI UTR reference number has already been used for another order or booking.',
          409
        );
      }
      throw err;
    }

    if (!insertRes.meta.changes) {
      return errorResponse(
        'This time slot is full for this window. Please select another time slot or date.',
        409,
        { code: 'SLOT_TAKEN' }
      );
    }
    serverSaved = true;
  }

  ctx.waitUntil(
    sendStructuredTelegramAlert(env, {
      title: '🩺 NAYA ₹99 VIDEO CHECKUP',
      sections: [
        {
          fields: [
            { label: 'Booking ID', value: bookingId, code: true },
            { label: 'Date & Slot', value: `${dateLabel} (${bookingDate}) • ${timeSlot}`, bold: true },
            { label: 'Fee', value: '₹99 (15-Min Video Diagnosis)' },
            ...(upiApp ? [{ label: 'UPI App', value: upiApp }] : []),
            upiUtr
              ? { label: 'UPI UTR (Verify ₹99 in Bank/PhonePe)', value: upiUtr, code: true }
              : {
                  label: 'Payment Verification',
                  value: '⚠️ UTR NOT ENTERED — Confirm ₹99 Payment Screenshot before Video Call!',
                },
          ],
        },
        {
          heading: '🌱 Patient & Plant Issue',
          fields: [
            { label: 'Customer', value: `${name} (${city})`, bold: true },
            { label: 'WhatsApp', value: phone, code: true },
            { label: 'Categories', value: categories.join(', ') },
            ...(issueNotes ? [{ label: 'Issue', value: issueNotes }] : []),
          ],
        },
      ],
      footer: serverSaved
        ? 'Saved in D1 Database • #/admin me video slot confirm karein'
        : 'Note: D1 Database not linked yet',
    })
  );

  return jsonResponse(
    {
      ok: true,
      serverSaved,
      booking: {
        bookingId,
        bookingDate,
        dateLabel,
        timeSlot,
        feeInr: 99,
        status: 'pending',
        createdAt: now,
      } satisfies Pick<
        Record<string, unknown>,
        never
      > & {
        bookingId: string;
        bookingDate: string;
        dateLabel: string;
        timeSlot: string;
        feeInr: number;
        status: BookingRecord['status'];
        createdAt: string;
      },
    },
    201
  );
}

interface CreateIndoreEnquiryInput extends Record<string, unknown> {
  name?: unknown;
  phone?: unknown;
  area?: unknown;
  gardenSize?: unknown;
  notes?: unknown;
}

export async function handleCreateIndoreEnquiry(
  request: Request,
  env: Env,
  ctx: ExecutionContext
): Promise<Response> {
  const guarded = await parseAndGuardSubmission<CreateIndoreEnquiryInput>(
    request,
    env,
    'enquiry',
    4,
    15 * 60 * 1000,
    (sec) => `Too many enquiries submitted. Please retry in ${sec}s.`
  );
  if (!guarded.ok) return guarded.response;
  const { body, nonceKey } = guarded;

  const name = cleanText(body.name, 100);
  const phone = normalizePhoneLast10(body.phone, true);
  const area = cleanText(body.area, 120);
  const gardenSize = cleanText(body.gardenSize, 40);
  const notes = cleanMultiline(body.notes, 600);

  if (!isValidPersonName(name)) return errorResponse('Please enter your genuine full name.');
  if (!phone) return errorResponse('Please enter a genuine 10-digit Indian mobile number.');
  if (!area || !gardenSize) return errorResponse('Locality and garden space are required.');

  const now = new Date().toISOString();
  const enquiryId = generateServerRef('IND-MALI');
  let serverSaved = false;

  if (env.DB) {
    await ensureSchema(env.DB);
    const dayCutoff = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const enqCount = await env.DB.prepare(
      `SELECT COUNT(*) AS cnt FROM indore_enquiries WHERE phone = ? AND created_at >= ?`
    )
      .bind(phone, dayCutoff)
      .first<{ cnt: number }>();
    if (Number(enqCount?.cnt ?? 0) >= 3) {
      return errorResponse(
        'Multiple enquiries already received from this number today. Please WhatsApp (+91 76102 32411) for urgent updates.',
        429
      );
    }
    const nonceAccepted = await consumeFormNonce(env.DB, nonceKey);
    if (!nonceAccepted) {
      return errorResponse('Security token already used. Please submit cleanly again.', 403, {
        code: 'FORM_TOKEN_USED',
      });
    }
    await env.DB.prepare(
      `INSERT INTO indore_enquiries (
        id, name, phone, area, garden_size, notes, status, admin_notes, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, 'new', '', ?, ?)`
    )
      .bind(enquiryId, name, phone, area, gardenSize, notes, now, now)
      .run();
    serverSaved = true;
  }

  ctx.waitUntil(
    sendStructuredTelegramAlert(env, {
      title: '🏡 NAYA INDORE HOME MALI REQUEST',
      sections: [
        {
          fields: [
            { label: 'Enquiry ID', value: enquiryId, code: true },
            { label: 'Customer', value: name, bold: true },
            { label: 'Phone', value: phone, code: true },
          ],
        },
        {
          heading: '📍 Indore Garden Details',
          fields: [
            { label: 'Locality', value: area, bold: true },
            { label: 'Garden Space', value: gardenSize },
            ...(notes ? [{ label: 'Notes', value: notes }] : []),
          ],
        },
      ],
      footer: serverSaved
        ? 'Saved in D1 Database • #/admin me gardener visit schedule karein'
        : 'Note: D1 Database not linked yet',
    })
  );

  return jsonResponse(
    {
      ok: true,
      serverSaved,
      enquiry: {
        enquiryId,
        name,
        area,
        gardenSize,
        status: 'new',
        createdAt: now,
      },
    },
    201
  );
}

// Verified Mali India customer reviews preserved directly on maliindia.com alongside live GMB sync.
const VERIFIED_WEBSITE_SEED: PublicReviewItem[] = [
  {
    id: 'site-verified-shital',
    authorName: 'Shital Shreevastav',
    city: 'Indore',
    serviceUsed: 'Organic Khaad & Live Plants',
    rating: 5,
    quote:
      'Mene kuch time pehle hi inki services li thi bahut acchi khaad hai sabhi mujhe bahut accha result mila hai mere sabhi paudhe bahut healthy ho gaye hai or mene kuch plants bhi mangwaye hai. Thank you so much mali india.',
    ownerReply:
      'Thank you so much for your kind words, Shital ji! 🌱 We are so happy to hear that our pure organic khaad gave your plants such healthy results and that you loved ordering live plants from Mali India. Whether you need chemical-free vermicompost, neem khali, flowering & indoor plants delivered across India, or plant care guidance from our Indore Plant Clinic, we are always glad to help your garden thrive!',
    source: 'website',
    verified: true,
    createdAt: '2026-12-18T12:00:00.000Z',
  },
  {
    id: 'site-verified-shivay',
    authorName: 'Shivay Advertising',
    city: 'Vijay Nagar, Indore',
    serviceUsed: 'Vijay Nagar Garden Setup',
    rating: 5,
    quote:
      'Vijay Nagar me ghar ke paudhon aur garden ka kaam karwaya tha. Time par aaye aur saare gamla-mitti achhe se set kar diye. Paudhe ab kaafi fresh aur healthy dikh rahe hain.',
    ownerReply:
      'Thank you so much for the 5-star review! 🌱 We are really glad our team reached Vijay Nagar on time and got all your pots, soil mix (gamla-mitti), and garden setup done cleanly so your plants look fresh and healthy. Thank you for trusting Mali India for home gardening services, repotting, and monthly mali visits in Vijay Nagar, Indore!',
    source: 'website',
    verified: true,
    createdAt: '2026-12-17T10:00:00.000Z',
  },
];

export async function handleGetReviews(env: Env): Promise<Response> {
  const gmb = await getGmbSummary(env);
  let dbReviews: PublicReviewItem[] = [];

  if (env.DB) {
    try {
      await ensureSchema(env.DB);
      const rows = await env.DB.prepare(
        `SELECT id, author_name, city, service_used, rating, quote, order_or_booking_ref, source, created_at
         FROM reviews
         WHERE approved = 1
         ORDER BY created_at DESC
         LIMIT 12`
      ).all<Omit<ReviewRecord, 'phone' | 'approved'>>();

      dbReviews = (rows.results ?? []).map((r) => ({
        id: r.id,
        authorName: r.author_name,
        city: r.city,
        serviceUsed: r.service_used,
        rating: r.rating,
        quote: r.quote,
        source: r.source,
        verified: Boolean(r.order_or_booking_ref || r.source === 'google'),
        createdAt: r.created_at,
      }));
    } catch {
      dbReviews = [];
    }
  }

  // Merge GMB + DB + preserved verified customer reviews (written newest-first, rating-only last)
  const seenAuthors = new Set<string>();
  const combined: PublicReviewItem[] = [];
  for (const item of [...gmb.reviews, ...dbReviews, ...VERIFIED_WEBSITE_SEED]) {
    const key = item.authorName.trim().toLowerCase();
    if (!key || seenAuthors.has(key)) continue;
    seenAuthors.add(key);
    combined.push(item);
  }
  const reviews = combined
    .sort((a, b) => {
      const pinnedDiff = Number(Boolean(b.pinnedTop)) - Number(Boolean(a.pinnedTop));
      if (pinnedDiff !== 0) return pinnedDiff;
      const ratingDiff = Number(Boolean(a.ratingOnly)) - Number(Boolean(b.ratingOnly));
      if (ratingDiff !== 0) return ratingDiff;
      return Date.parse(b.createdAt || '') - Date.parse(a.createdAt || '');
    })
    .slice(0, 12);

  return jsonResponse(
    {
      ok: true,
      databaseConnected: Boolean(env.DB),
      gmb: {
        configured: gmb.configured,
        placeName: gmb.placeName,
        rating: gmb.rating,
        totalRatings: gmb.totalRatings,
        reviewUrl: gmb.reviewUrl,
        mapsUri: gmb.mapsUri,
      },
      reviews,
    },
    200,
    'public, max-age=120'
  );
}

interface CreateReviewInput extends Record<string, unknown> {
  authorName?: unknown;
  city?: unknown;
  serviceUsed?: unknown;
  rating?: unknown;
  quote?: unknown;
  phone?: unknown;
  orderOrBookingRef?: unknown;
}

export async function handleCreateReview(
  request: Request,
  env: Env,
  ctx: ExecutionContext
): Promise<Response> {
  const guarded = await parseAndGuardSubmission<CreateReviewInput>(
    request,
    env,
    'review',
    3,
    30 * 60 * 1000,
    (sec) => `Too many review submissions. Please wait ${sec}s and try again.`
  );
  if (!guarded.ok) return guarded.response;
  const { body, nonceKey } = guarded;

  const authorName = cleanText(body.authorName, 80);
  const city = cleanText(body.city, 80);
  const serviceUsed = cleanText(body.serviceUsed, 80) || 'Mali India Plant Care';
  const quote = cleanMultiline(body.quote, 500);
  const rawPhone = cleanText(body.phone, 20);
  const phone = rawPhone ? normalizePhoneLast10(rawPhone, true) : '';
  const ref = cleanText(body.orderOrBookingRef, 32).toUpperCase();
  const rating = Math.round(Number(body.rating));

  if (!isValidPersonName(authorName) || !isValidPersonName(city)) {
    return errorResponse('Please enter a genuine name and city.');
  }
  if (rawPhone && !phone) {
    return errorResponse('Please enter a genuine 10-digit Indian mobile number or leave it blank.');
  }
  if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
    return errorResponse('Rating must be between 1 and 5 stars.');
  }
  if (quote.length < 10) {
    return errorResponse('Please write at least 10 characters sharing your honest experience.');
  }

  if (!env.DB) {
    return errorResponse(
      'Review storage database is not linked yet. You can share your feedback directly via our WhatsApp desk.',
      503
    );
  }

  await ensureSchema(env.DB);
  const nonceAccepted = await consumeFormNonce(env.DB, nonceKey);
  if (!nonceAccepted) {
    return errorResponse('Security token already used. Please submit cleanly again.', 403, {
      code: 'FORM_TOKEN_USED',
    });
  }
  const reviewId = generateServerRef('MI-REV');
  const now = new Date().toISOString();

  await env.DB.prepare(
    `INSERT INTO reviews (
      id, author_name, city, service_used, rating, quote, phone,
      order_or_booking_ref, source, approved, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'website', 0, ?)`
  )
    .bind(reviewId, authorName, city, serviceUsed, rating, quote, phone, ref, now)
    .run();

  ctx.waitUntil(
    sendStructuredTelegramAlert(env, {
      title: '⭐ NAYA WEBSITE REVIEW (Approval Pending)',
      sections: [
        {
          fields: [
            { label: 'Review ID', value: reviewId, code: true },
            { label: 'Rating', value: `${'★'.repeat(rating)} (${rating}/5)`, bold: true },
            { label: 'From', value: `${authorName} — ${city}` },
            { label: 'Service', value: serviceUsed },
            ...(ref ? [{ label: 'Ref ID', value: ref, code: true }] : []),
          ],
        },
        {
          heading: '💬 Customer Feedback',
          fields: [{ value: `"${quote}"`, italic: true }],
        },
      ],
      footer: 'Open #/admin -> Reviews to approve & publish live.',
    })
  );

  return jsonResponse(
    {
      ok: true,
      reviewId,
      message:
        'Thank you! Your review has been received and will appear live after quick verification in our clinic dashboard.',
    },
    201
  );
}

export async function handleGetSocialStats(env: Env): Promise<Response> {
  try {
    const { publicStats } = await getSocialStats(env, false);
    return jsonResponse(
      { ok: true, social: publicStats },
      200,
      'public, max-age=300'
    );
  } catch {
    return jsonResponse(
      {
        ok: true,
        social: {
          username: 'mali_india777',
          followersCount: 72700,
          views90d: 0,
          source: 'fallback',
          apiConfigured: false,
          fetchedAt: null,
        },
      },
      200,
      'no-store'
    );
  }
}

export async function handleGetPaymentConfig(env: Env): Promise<Response> {
  try {
    const payment = await getPaymentConfig(env);
    return jsonResponse({ ok: true, payment }, 200, 'no-store');
  } catch {
    return jsonResponse({ ok: true, payment: DEFAULT_PAYMENT_CONFIG }, 200, 'no-store');
  }
}

type PaymentTargetKind = 'order' | 'booking';

interface TargetPaymentRow {
  table: 'orders' | 'bookings';
  id: string;
  customerName: string;
  phone: string;
  amountInr: number;
  upiUtr: string | null;
  status: string;
  createdAt: string;
}

async function fetchTargetPaymentRecord(
  db: D1Database,
  kind: PaymentTargetKind,
  ref: string,
  phone: string
): Promise<TargetPaymentRow | null> {
  if (kind === 'order') {
    const row = await db
      .prepare(
        `SELECT id, customer_name, phone, total, upi_utr, status, created_at
         FROM orders WHERE UPPER(id) = ? AND phone = ? LIMIT 1`
      )
      .bind(ref, phone)
      .first<{
        id: string;
        customer_name: string;
        phone: string;
        total: number;
        upi_utr: string | null;
        status: string;
        created_at: string;
      }>();
    if (!row) return null;
    return {
      table: 'orders',
      id: row.id,
      customerName: row.customer_name,
      phone: row.phone,
      amountInr: Number(row.total),
      upiUtr: row.upi_utr,
      status: row.status,
      createdAt: row.created_at,
    };
  }

  const row = await db
    .prepare(
      `SELECT id, name, phone, fee_inr, upi_utr, status, created_at
       FROM bookings WHERE UPPER(id) = ? AND phone = ? LIMIT 1`
    )
    .bind(ref, phone)
    .first<{
      id: string;
      name: string;
      phone: string;
      fee_inr: number;
      upi_utr: string | null;
      status: string;
      created_at: string;
    }>();
  if (!row) return null;
  return {
    table: 'bookings',
    id: row.id,
    customerName: row.name,
    phone: row.phone,
    amountInr: Number(row.fee_inr || 99),
    upiUtr: row.upi_utr,
    status: row.status,
    createdAt: row.created_at,
  };
}

async function confirmPaymentAtomically(
  env: Env,
  ctx: ExecutionContext,
  target: TargetPaymentRow,
  verifiedUtr: string,
  providerLabel: string
): Promise<boolean> {
  if (!env.DB) return false;
  const now = new Date().toISOString();
  const res = await env.DB.prepare(
    `UPDATE ${target.table}
     SET status = 'confirmed',
         upi_utr = COALESCE(NULLIF(TRIM(upi_utr), ''), ?),
         updated_at = ?
     WHERE id = ? AND status = 'pending'`
  )
    .bind(verifiedUtr, now, target.id)
    .run();

  if (res.meta.changes) {
    ctx.waitUntil(
      sendStructuredTelegramAlert(env, {
        title: `✅ AUTO-VERIFIED PAYMENT (${providerLabel})`,
        sections: [
          {
            fields: [
              { label: target.table === 'orders' ? 'Order ID' : 'Booking ID', value: target.id, code: true },
              { label: 'Amount Paid', value: `₹${target.amountInr}`, bold: true },
              { label: 'Verified UTR', value: verifiedUtr, code: true },
              { label: 'Customer', value: `${target.customerName} (${target.phone})` },
            ],
          },
        ],
        footer: 'Server verified via configured payment provider • Auto-marked CONFIRMED in #/admin',
      })
    );
    return true;
  }
  return false;
}

export async function handlePaymentStatusCheck(
  request: Request,
  url: URL,
  env: Env,
  ctx: ExecutionContext
): Promise<Response> {
  const rl = await checkRateLimit(env.DB, 'payment-status', request, 45, 10 * 60 * 1000);
  if (!rl.allowed) {
    return errorResponse(
      `Too many status checks. Please wait ${rl.retryAfterSec}s.`,
      429
    );
  }

  const kindRaw = cleanText(url.searchParams.get('kind'), 20).toLowerCase();
  const kind: PaymentTargetKind = kindRaw === 'booking' ? 'booking' : 'order';
  const ref = cleanText(url.searchParams.get('ref'), 32).toUpperCase();
  const phone = normalizePhoneLast10(url.searchParams.get('phone'));

  if (!ref || !phone) {
    return errorResponse('Valid reference ID and 10-digit phone are required.');
  }
  if (!env.DB) {
    return errorResponse('Payment status storage is not configured.', 503);
  }

  await ensureSchema(env.DB);
  const target = await fetchTargetPaymentRecord(env.DB, kind, ref, phone);
  if (!target) {
    return errorResponse('No matching order or booking found.', 404);
  }

  const paymentCfg = await getPaymentConfig(env);
  let effectiveStatus = target.status;
  let effectiveUtr = target.upiUtr;

  if (effectiveStatus === 'pending' && paymentCfg.autoVerifyEnabled) {
    const verification = await verifyPaymentWithConfiguredProvider(env, {
      table: target.table,
      refId: target.id,
      expectedInr: target.amountInr,
    });
    if (verification.verified && verification.utr) {
      const transitioned = await confirmPaymentAtomically(
        env,
        ctx,
        target,
        verification.utr,
        verification.provider
      );
      if (transitioned) {
        effectiveStatus = 'confirmed';
        effectiveUtr = effectiveUtr || verification.utr;
      }
    }
  }

  const createdMs = Date.parse(target.createdAt);
  const expiresAtIso = Number.isFinite(createdMs)
    ? new Date(createdMs + 15 * 60 * 1000).toISOString()
    : null;

  return jsonResponse({
    ok: true,
    kind,
    ref: target.id,
    status: effectiveStatus,
    amountInr: target.amountInr,
    upiUtr: effectiveUtr,
    provider: paymentCfg.provider,
    autoVerifyEnabled: paymentCfg.autoVerifyEnabled,
    createdAt: target.createdAt,
    expiresAt: expiresAtIso,
  });
}

interface SubmitUtrInput extends Record<string, unknown> {
  kind?: unknown;
  ref?: unknown;
  phone?: unknown;
  utr?: unknown;
}

export async function handlePaymentSubmitUtr(
  request: Request,
  env: Env,
  ctx: ExecutionContext
): Promise<Response> {
  const guarded = await parseAndGuardSubmission<SubmitUtrInput>(
    request,
    env,
    'submit-utr',
    10,
    15 * 60 * 1000,
    (sec) => `Too many UTR verification attempts. Please wait ${sec}s.`
  );
  if (!guarded.ok) return guarded.response;
  const { body, nonceKey } = guarded;

  const kind: PaymentTargetKind =
    cleanText(body.kind, 20).toLowerCase() === 'booking' ? 'booking' : 'order';
  const ref = cleanText(body.ref, 32).toUpperCase();
  const phone = normalizePhoneLast10(body.phone);
  const utrCheck = validateUpiUtrInput(body.utr);

  if (!ref || !phone) {
    return errorResponse('Valid reference ID and registered 10-digit mobile number are required.');
  }
  if (!utrCheck.valid || !utrCheck.normalized) {
    return errorResponse(
      utrCheck.reason || 'Please enter your genuine 12-digit UPI UTR from PhonePe, GPay, or Paytm.'
    );
  }
  if (!env.DB) {
    return errorResponse('Database is not bound.', 503);
  }

  await ensureSchema(env.DB);
  const target = await fetchTargetPaymentRecord(env.DB, kind, ref, phone);
  if (!target) {
    return errorResponse('No matching order or booking found for this phone number.', 404);
  }
  if (target.status === 'cancelled') {
    return errorResponse('Cancelled entries cannot accept a payment UTR.', 409);
  }

  const normalizedUtr = utrCheck.normalized;
  if (target.upiUtr && target.upiUtr.trim().toUpperCase() !== normalizedUtr) {
    return errorResponse(
      'A UPI UTR has already been locked for this reference. Message WhatsApp (+91 76102 32411) for manual assistance.',
      409
    );
  }

  if (await isUpiUtrAlreadyUsed(env.DB, normalizedUtr, { table: target.table, id: target.id })) {
    return errorResponse(
      'This UPI UTR reference number has already been used for another order or consultation.',
      409
    );
  }

  const nonceAccepted = await consumeFormNonce(env.DB, nonceKey);
  if (!nonceAccepted) {
    return errorResponse('Security token already used. Please submit cleanly again.', 403, {
      code: 'FORM_TOKEN_USED',
    });
  }

  const now = new Date().toISOString();
  try {
    const updRes = await env.DB.prepare(
      `UPDATE ${target.table}
       SET upi_utr = ?, updated_at = ?
       WHERE id = ? AND status != 'cancelled' AND (upi_utr IS NULL OR TRIM(upi_utr) = '' OR UPPER(REPLACE(upi_utr, ' ', '')) = ?)`
    )
      .bind(normalizedUtr, now, target.id, normalizedUtr)
      .run();
    if (!updRes.meta.changes) {
      return errorResponse(
        'A UPI UTR has already been locked for this reference. Message WhatsApp (+91 76102 32411) for manual assistance.',
        409
      );
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    if (/UNIQUE constraint/i.test(msg)) {
      return errorResponse(
        'This UPI UTR reference number has already been used for another order or consultation.',
        409
      );
    }
    throw err;
  }

  const paymentCfg = await getPaymentConfig(env);
  let finalStatus = target.status;
  let autoVerified = false;

  if (finalStatus === 'pending' && paymentCfg.autoVerifyEnabled) {
    const verification = await verifyPaymentWithConfiguredProvider(env, {
      table: target.table,
      refId: target.id,
      expectedInr: target.amountInr,
    });
    if (verification.verified && verification.utr) {
      const transitioned = await confirmPaymentAtomically(
        env,
        ctx,
        target,
        verification.utr,
        verification.provider
      );
      if (transitioned) {
        finalStatus = 'confirmed';
        autoVerified = true;
      }
    }
  }

  if (!autoVerified) {
    ctx.waitUntil(
      sendStructuredTelegramAlert(env, {
        title: `💳 UTR SUBMITTED (${target.table === 'orders' ? 'ORDER' : 'CONSULT'})`,
        sections: [
          {
            fields: [
              { label: target.table === 'orders' ? 'Order ID' : 'Booking ID', value: target.id, code: true },
              { label: 'Amount Due', value: `₹${target.amountInr}`, bold: true },
              { label: 'Submitted UTR', value: normalizedUtr, code: true },
              { label: 'Customer', value: `${target.customerName} (${target.phone})` },
            ],
          },
        ],
        footer: 'PhonePe/Bank app me ₹Amount aur UTR match karke #/admin me Confirm dabaein.',
      })
    );
  }

  return jsonResponse({
    ok: true,
    kind,
    ref: target.id,
    upiUtr: normalizedUtr,
    status: finalStatus,
    autoVerified,
  });
}
