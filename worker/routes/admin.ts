import {
  constantTimeEqual,
  createAdminToken,
  verifyAdminRequest,
} from '../auth';
import {
  checkRateLimit,
  clearRateLimit,
  ensureSchema,
  recordAdminAuditLog,
} from '../db';
import { getGmbDetails, updateGmbConfig } from '../gmb';
import { getSocialStats, updateSocialConfig } from '../instagram';
import { getAdminPaymentConfig, updatePaymentConfig } from '../payment';
import {
  BOOKING_STATUSES,
  cleanMultiline,
  cleanText,
  ENQUIRY_STATUSES,
  errorResponse,
  jsonResponse,
  ORDER_STATUSES,
  parseJsonBody,
} from '../http';
import type {
  AdminAuditLogRecord,
  BookingRecord,
  CatalogNoteRecord,
  Env,
  FounderExpenseRecord,
  FounderTaskRecord,
  GrowthLogRecord,
  IndoreEnquiryRecord,
  OrderRecord,
  PaymentProvider,
  ReviewRecord,
} from '../types';

export async function handleAdminLogin(request: Request, env: Env): Promise<Response> {
  const secret = env.ADMIN_PASSWORD?.trim();
  if (!secret) {
    return errorResponse(
      'ADMIN_PASSWORD secret is not configured in Cloudflare Worker Settings -> Runtime variables and secrets.',
      503
    );
  }

  const rl = await checkRateLimit(env.DB, 'admin-login', request, 5, 15 * 60 * 1000);
  if (!rl.allowed) {
    return errorResponse(
      `Too many login attempts. Please wait ${rl.retryAfterSec} seconds before trying again.`,
      429
    );
  }

  const body = await parseJsonBody<{ password?: unknown }>(request);
  const password = typeof body?.password === 'string' ? body.password.trim() : '';
  if (!password || !constantTimeEqual(password, secret)) {
    await new Promise((resolve) => setTimeout(resolve, 350));
    console.warn('Failed admin login attempt');
    await recordAdminAuditLog(env.DB, request, {
      action: 'admin_login_failed',
      targetType: 'auth',
      summary: 'Failed admin login attempt blocked.',
    });
    return errorResponse('Incorrect admin password.', 401);
  }

  await clearRateLimit(env.DB, 'admin-login', request);
  const session = await createAdminToken(secret);
  await recordAdminAuditLog(env.DB, request, {
    action: 'admin_login_success',
    targetType: 'auth',
    summary: 'Admin session issued cleanly.',
  });
  return jsonResponse({ ok: true, ...session });
}

export async function handleAdminOverview(request: Request, env: Env): Promise<Response> {
  const auth = await verifyAdminRequest(request, env);
  if (!auth.ok) return errorResponse(auth.error, auth.status);

  const [{ adminStats }, { adminSummary: gmbStats }, paymentConfig] = await Promise.all([
    getSocialStats(env, false),
    getGmbDetails(env, false),
    getAdminPaymentConfig(env),
  ]);

  const integrations = {
    databaseConnected: false,
    telegramConfigured: Boolean(env.TELEGRAM_BOT_TOKEN?.trim() && env.TELEGRAM_CHAT_ID?.trim()),
    gmbConfigured: Boolean(gmbStats.configured && gmbStats.fetchedAt !== null),
    gmbKeyConfigured: gmbStats.configured,
    gmbReviewUrl: env.GMB_REVIEW_URL?.trim() || null,
    gmbPlaceId: gmbStats.placeId || env.GMB_PLACE_ID?.trim() || null,
    instagramApiConfigured: adminStats.apiConfigured,
  };

  if (!env.DB) {
    return jsonResponse({
      ok: true,
      integrations,
      socialStats: adminStats,
      gmbStats,
      paymentConfig,
      stats: {
        totalOrders: 0,
        pendingOrders: 0,
        confirmedOrdersCount: 0,
        confirmedRevenueInr: 0,
        pendingValueInr: 0,
        totalRevenueInr: 0,
        totalBookings: 0,
        pendingBookings: 0,
        totalEnquiries: 0,
        pendingReviews: 0,
        loadedLimit: 250,
      },
      orders: [],
      bookings: [],
      enquiries: [],
      reviews: [],
      auditLogs: [],
      expenses: [],
      tasks: [],
      growthLogs: [],
      catalogNotes: [],
    });
  }

  await ensureSchema(env.DB);
  integrations.databaseConnected = true;

  const url = new URL(request.url);
  const limitParam = url.searchParams.get('limit')?.trim().toLowerCase();
  const rowLimit =
    limitParam === 'all'
      ? 2000
      : Math.min(2000, Math.max(50, Number.parseInt(limitParam ?? '250', 10) || 250));

  const [
    orderAgg,
    bookingAgg,
    enquiryAgg,
    reviewAgg,
    ordersRes,
    bookingsRes,
    enquiriesRes,
    reviewsRes,
    auditRes,
    expensesRes,
    tasksRes,
    growthRes,
    catalogRes,
  ] = await Promise.all([
    env.DB.prepare(
      `SELECT
         COUNT(*) as totalOrders,
         COALESCE(SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END), 0) as pendingOrders,
         COALESCE(SUM(CASE WHEN status IN ('confirmed', 'packed', 'dispatched', 'delivered') THEN 1 ELSE 0 END), 0) as confirmedOrdersCount,
         COALESCE(SUM(CASE WHEN status IN ('confirmed', 'packed', 'dispatched', 'delivered') THEN total ELSE 0 END), 0) as confirmedRevenueInr,
         COALESCE(SUM(CASE WHEN status = 'pending' THEN total ELSE 0 END), 0) as pendingValueInr
       FROM orders`
    ).first<{
      totalOrders: number;
      pendingOrders: number;
      confirmedOrdersCount: number;
      confirmedRevenueInr: number;
      pendingValueInr: number;
    }>(),
    env.DB.prepare(
      `SELECT
         COUNT(*) as totalBookings,
         COALESCE(SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END), 0) as pendingBookings,
         COALESCE(SUM(CASE WHEN status IN ('confirmed', 'completed') THEN fee_inr ELSE 0 END), 0) as confirmedConsultRevenueInr
       FROM bookings`
    ).first<{
      totalBookings: number;
      pendingBookings: number;
      confirmedConsultRevenueInr: number;
    }>(),
    env.DB.prepare(`SELECT COUNT(*) as totalEnquiries FROM indore_enquiries`).first<{
      totalEnquiries: number;
    }>(),
    env.DB.prepare(
      `SELECT COALESCE(SUM(CASE WHEN approved = 0 THEN 1 ELSE 0 END), 0) as pendingReviews FROM reviews`
    ).first<{ pendingReviews: number }>(),
    env.DB.prepare(`SELECT * FROM orders ORDER BY created_at DESC LIMIT ?`)
      .bind(rowLimit)
      .all<OrderRecord>(),
    env.DB.prepare(`SELECT * FROM bookings ORDER BY created_at DESC LIMIT ?`)
      .bind(rowLimit)
      .all<BookingRecord>(),
    env.DB.prepare(`SELECT * FROM indore_enquiries ORDER BY created_at DESC LIMIT ?`)
      .bind(rowLimit)
      .all<IndoreEnquiryRecord>(),
    env.DB.prepare(`SELECT * FROM reviews ORDER BY created_at DESC LIMIT ?`)
      .bind(rowLimit)
      .all<ReviewRecord>(),
    env.DB.prepare(`SELECT * FROM admin_audit_logs ORDER BY created_at DESC LIMIT 50`)
      .all<AdminAuditLogRecord>(),
    env.DB.prepare(`SELECT * FROM founder_expenses ORDER BY expense_date DESC, created_at DESC LIMIT 200`)
      .all<FounderExpenseRecord>(),
    env.DB.prepare(`SELECT * FROM founder_tasks ORDER BY created_at DESC LIMIT 150`)
      .all<FounderTaskRecord>(),
    env.DB.prepare(`SELECT * FROM growth_logs ORDER BY log_date DESC, created_at DESC LIMIT 120`)
      .all<GrowthLogRecord>(),
    env.DB.prepare(`SELECT * FROM catalog_notes`).all<CatalogNoteRecord>(),
  ]);

  const orders = (ordersRes.results ?? []).map((row) => ({
    ...row,
    items: (() => {
      try {
        return JSON.parse(row.items_json);
      } catch {
        return [];
      }
    })(),
  }));

  const bookings = (bookingsRes.results ?? []).map((row) => ({
    ...row,
    categories: (() => {
      try {
        return JSON.parse(row.categories_json);
      } catch {
        return [];
      }
    })(),
  }));

  const enquiries = enquiriesRes.results ?? [];
  const reviews = reviewsRes.results ?? [];
  const auditLogs = auditRes.results ?? [];
  const expenses = expensesRes.results ?? [];
  const tasks = tasksRes.results ?? [];
  const growthLogs = growthRes.results ?? [];
  const catalogNotes = catalogRes.results ?? [];

  const confirmedOrdersRevenueInr = Number(orderAgg?.confirmedRevenueInr ?? 0);
  const confirmedConsultRevenueInr = Number(bookingAgg?.confirmedConsultRevenueInr ?? 0);
  const totalLoggedExpensesInr = expenses.reduce((sum, e) => sum + Number(e.amount_inr || 0), 0);
  const stats = {
    totalOrders: Number(orderAgg?.totalOrders ?? orders.length),
    pendingOrders: Number(orderAgg?.pendingOrders ?? 0),
    confirmedOrdersCount: Number(orderAgg?.confirmedOrdersCount ?? 0),
    confirmedRevenueInr: confirmedOrdersRevenueInr,
    confirmedConsultRevenueInr,
    totalLoggedExpensesInr,
    pendingValueInr: Number(orderAgg?.pendingValueInr ?? 0),
    totalRevenueInr: confirmedOrdersRevenueInr + confirmedConsultRevenueInr,
    totalBookings: Number(bookingAgg?.totalBookings ?? bookings.length),
    pendingBookings: Number(bookingAgg?.pendingBookings ?? 0),
    totalEnquiries: Number(enquiryAgg?.totalEnquiries ?? enquiries.length),
    pendingReviews: Number(reviewAgg?.pendingReviews ?? 0),
    loadedLimit: rowLimit,
  };

  return jsonResponse({
    ok: true,
    integrations,
    socialStats: adminStats,
    gmbStats,
    paymentConfig,
    stats,
    orders,
    bookings,
    enquiries,
    reviews,
    auditLogs,
    expenses,
    tasks,
    growthLogs,
    catalogNotes,
  });
}

export async function handleAdminUpdatePaymentSettings(
  request: Request,
  env: Env
): Promise<Response> {
  const auth = await verifyAdminRequest(request, env);
  if (!auth.ok) return errorResponse(auth.error, auth.status);
  if (!env.DB) return errorResponse('D1 database is not bound.', 503);

  const body = await parseJsonBody<{
    upiId?: unknown;
    payeeName?: unknown;
    qrImageUrl?: unknown;
    showQr?: unknown;
    provider?: unknown;
    paytmMid?: unknown;
    phonepeClientId?: unknown;
    phonepeClientSecret?: unknown;
    phonepeClientVersion?: unknown;
    phonepeEnvironment?: unknown;
    clearProviderSecrets?: unknown;
  }>(request);

  if (!body) return errorResponse('Invalid JSON payload.');

  try {
    const rawEnv = typeof body.phonepeEnvironment === 'string' ? body.phonepeEnvironment.trim() : undefined;
    const paymentConfig = await updatePaymentConfig(env, {
      upiId: typeof body.upiId === 'string' ? cleanText(body.upiId, 120) : undefined,
      payeeName: typeof body.payeeName === 'string' ? cleanText(body.payeeName, 120) : undefined,
      qrImageUrl:
        typeof body.qrImageUrl === 'string' ? cleanText(body.qrImageUrl, 400) : undefined,
      showQr: typeof body.showQr === 'boolean' ? body.showQr : undefined,
      provider: typeof body.provider === 'string' ? (cleanText(body.provider, 30) as PaymentProvider) : undefined,
      paytmMid: typeof body.paytmMid === 'string' ? cleanText(body.paytmMid, 60) : undefined,
      phonepeClientId:
        typeof body.phonepeClientId === 'string' ? cleanText(body.phonepeClientId, 160) : undefined,
      phonepeClientSecret:
        typeof body.phonepeClientSecret === 'string'
          ? cleanText(body.phonepeClientSecret, 220)
          : undefined,
      phonepeClientVersion:
        typeof body.phonepeClientVersion === 'string'
          ? cleanText(body.phonepeClientVersion, 12)
          : undefined,
      phonepeEnvironment: rawEnv === 'sandbox' ? 'sandbox' : rawEnv === 'production' ? 'production' : undefined,
      clearProviderSecrets: body.clearProviderSecrets === true,
    });
    await recordAdminAuditLog(env.DB, request, {
      action: 'payment_settings_updated',
      targetType: 'settings',
      targetId: 'payment',
      summary: `Payment provider=${paymentConfig.provider}, UPI=${paymentConfig.upiId}`,
    });
    return jsonResponse({ ok: true, paymentConfig });
  } catch (err) {
    return errorResponse(err instanceof Error ? err.message : 'Invalid payment settings.');
  }
}

export async function handleAdminUpdateGmbSettings(
  request: Request,
  env: Env
): Promise<Response> {
  const auth = await verifyAdminRequest(request, env);
  if (!auth.ok) return errorResponse(auth.error, auth.status);
  if (!env.DB) return errorResponse('D1 database is not bound.', 503);

  const body = await parseJsonBody<{
    googlePlacesApiKey?: unknown;
    placeId?: unknown;
    clearKey?: unknown;
    syncNow?: unknown;
  }>(request);

  if (!body) return errorResponse('Invalid JSON payload.');

  const gmbStats = await updateGmbConfig(env, {
    googlePlacesApiKey:
      typeof body.googlePlacesApiKey === 'string'
        ? body.googlePlacesApiKey.trim().slice(0, 240)
        : undefined,
    placeId: typeof body.placeId === 'string' ? cleanText(body.placeId, 120) : undefined,
    clearKey: body.clearKey === true,
    syncNow: body.syncNow === true,
  });

  await recordAdminAuditLog(env.DB, request, {
    action: 'gmb_settings_updated',
    targetType: 'settings',
    targetId: 'gmb',
    summary: `Updated GMB settings (place=${gmbStats.placeId || 'default'}, sync=${body.syncNow === true})`,
  });

  return jsonResponse({ ok: true, gmbStats });
}

export async function handleAdminUpdateSocialStats(
  request: Request,
  env: Env
): Promise<Response> {
  const auth = await verifyAdminRequest(request, env);
  if (!auth.ok) return errorResponse(auth.error, auth.status);
  if (!env.DB) return errorResponse('D1 database is not bound.', 503);

  const body = await parseJsonBody<{
    igUserId?: unknown;
    igAccessToken?: unknown;
    clearToken?: unknown;
    manualFollowers?: unknown;
    manualViews90d?: unknown;
    syncNow?: unknown;
  }>(request);

  if (!body) return errorResponse('Invalid JSON payload.');

  const parseOptInt = (v: unknown): number | null | undefined => {
    if (v === undefined) return undefined;
    if (v === null || v === '') return null;
    const n = Number(v);
    if (!Number.isFinite(n) || n < 0) return null;
    return Math.round(n);
  };

  const socialStats = await updateSocialConfig(env, {
    igUserId: typeof body.igUserId === 'string' ? cleanText(body.igUserId, 80) : undefined,
    igAccessToken:
      typeof body.igAccessToken === 'string' ? body.igAccessToken.trim().slice(0, 600) : undefined,
    clearToken: body.clearToken === true,
    manualFollowers: parseOptInt(body.manualFollowers),
    manualViews90d: parseOptInt(body.manualViews90d),
    syncNow: body.syncNow === true,
  });

  await recordAdminAuditLog(env.DB, request, {
    action: 'social_settings_updated',
    targetType: 'settings',
    targetId: 'social',
    summary: `Updated social stats config (sync=${body.syncNow === true})`,
  });

  return jsonResponse({ ok: true, socialStats });
}

async function handleStatusUpdate(
  request: Request,
  env: Env,
  table: 'orders' | 'bookings' | 'indore_enquiries',
  id: string,
  allowedStatuses: readonly string[]
): Promise<Response> {
  const auth = await verifyAdminRequest(request, env);
  if (!auth.ok) return errorResponse(auth.error, auth.status);
  if (!env.DB) return errorResponse('D1 database is not bound.', 503);

  const body = await parseJsonBody<{ status?: unknown; adminNotes?: unknown }>(request);
  if (!body) return errorResponse('Invalid JSON payload.');

  const status = cleanText(body.status, 30);
  if (!allowedStatuses.includes(status)) {
    return errorResponse(`Invalid status. Expected one of: ${allowedStatuses.join(', ')}`);
  }

  const adminNotes =
    body.adminNotes !== undefined ? cleanMultiline(body.adminNotes, 500) : undefined;

  await ensureSchema(env.DB);
  const now = new Date().toISOString();

  const result =
    adminNotes !== undefined
      ? await env.DB.prepare(
          `UPDATE ${table} SET status = ?, admin_notes = ?, updated_at = ? WHERE id = ?`
        )
          .bind(status, adminNotes, now, id)
          .run()
      : await env.DB.prepare(`UPDATE ${table} SET status = ?, updated_at = ? WHERE id = ?`)
          .bind(status, now, id)
          .run();

  if (!result.meta.changes) return errorResponse('Record not found.', 404);
  await recordAdminAuditLog(env.DB, request, {
    action: `${table}_status_updated`,
    targetType: table,
    targetId: id,
    summary: `Status -> ${status}${adminNotes !== undefined ? ' (notes updated)' : ''}`,
  });
  return jsonResponse({ ok: true, id, status, updatedAt: now });
}

export function handleAdminUpdateOrder(
  id: string,
  request: Request,
  env: Env
): Promise<Response> {
  return handleStatusUpdate(request, env, 'orders', id, ORDER_STATUSES);
}

export function handleAdminUpdateBooking(
  id: string,
  request: Request,
  env: Env
): Promise<Response> {
  return handleStatusUpdate(request, env, 'bookings', id, BOOKING_STATUSES);
}

export function handleAdminUpdateEnquiry(
  id: string,
  request: Request,
  env: Env
): Promise<Response> {
  return handleStatusUpdate(request, env, 'indore_enquiries', id, ENQUIRY_STATUSES);
}

async function handleDeleteRow(
  id: string,
  request: Request,
  env: Env,
  table: 'orders' | 'bookings' | 'indore_enquiries' | 'reviews'
): Promise<Response> {
  const auth = await verifyAdminRequest(request, env);
  if (!auth.ok) return errorResponse(auth.error, auth.status);
  if (!env.DB) return errorResponse('D1 database is not bound.', 503);

  await ensureSchema(env.DB);
  const res = await env.DB.prepare(`DELETE FROM ${table} WHERE id = ?`).bind(id).run();
  if (!res.meta.changes) return errorResponse('Record not found.', 404);
  await recordAdminAuditLog(env.DB, request, {
    action: `${table}_deleted`,
    targetType: table,
    targetId: id,
    summary: `Deleted ${table} record ${id}`,
  });
  return jsonResponse({ ok: true, id, deleted: true });
}

export function handleAdminDeleteOrder(
  id: string,
  request: Request,
  env: Env
): Promise<Response> {
  return handleDeleteRow(id, request, env, 'orders');
}

export function handleAdminDeleteBooking(
  id: string,
  request: Request,
  env: Env
): Promise<Response> {
  return handleDeleteRow(id, request, env, 'bookings');
}

export function handleAdminDeleteEnquiry(
  id: string,
  request: Request,
  env: Env
): Promise<Response> {
  return handleDeleteRow(id, request, env, 'indore_enquiries');
}

export async function handleAdminReviewAction(
  id: string,
  request: Request,
  env: Env
): Promise<Response> {
  if (request.method === 'DELETE') {
    return handleDeleteRow(id, request, env, 'reviews');
  }

  const auth = await verifyAdminRequest(request, env);
  if (!auth.ok) return errorResponse(auth.error, auth.status);
  if (!env.DB) return errorResponse('D1 database is not bound.', 503);

  await ensureSchema(env.DB);

  const body = await parseJsonBody<{ approved?: unknown }>(request);
  if (typeof body?.approved !== 'boolean') {
    return errorResponse('Boolean field "approved" is required.');
  }

  const res = await env.DB.prepare(`UPDATE reviews SET approved = ? WHERE id = ?`)
    .bind(body.approved ? 1 : 0, id)
    .run();

  if (!res.meta.changes) return errorResponse('Review not found.', 404);
  await recordAdminAuditLog(env.DB, request, {
    action: 'review_moderated',
    targetType: 'reviews',
    targetId: id,
    summary: `Review approved=${body.approved}`,
  });
  return jsonResponse({ ok: true, id, approved: body.approved });
}
