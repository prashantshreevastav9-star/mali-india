import { ensureSchema } from './db';
import type { Env, PaymentConfig } from './types';

export const DEFAULT_PAYMENT_CONFIG: PaymentConfig = {
  upiId: '7610232411-4@ybl',
  payeeName: 'PRASHANT SHRIVASTAVA',
  qrImageUrl: './images/mali-india-upi-qr.jpg',
  showQr: true,
  updatedAt: null,
};

interface PaymentRow {
  id: string;
  upi_id: string;
  payee_name: string;
  qr_image_url: string;
  show_qr: number;
  updated_at: string | null;
}

async function ensurePaymentRow(db: D1Database): Promise<PaymentRow> {
  await ensureSchema(db);
  await db
    .prepare(
      `INSERT OR IGNORE INTO payment_settings (id, upi_id, payee_name, qr_image_url, show_qr)
       VALUES ('singleton', ?, ?, ?, 1)`
    )
    .bind(
      DEFAULT_PAYMENT_CONFIG.upiId,
      DEFAULT_PAYMENT_CONFIG.payeeName,
      DEFAULT_PAYMENT_CONFIG.qrImageUrl
    )
    .run();

  const row = await db
    .prepare(`SELECT * FROM payment_settings WHERE id = 'singleton' LIMIT 1`)
    .first<PaymentRow>();

  return (
    row ?? {
      id: 'singleton',
      upi_id: DEFAULT_PAYMENT_CONFIG.upiId,
      payee_name: DEFAULT_PAYMENT_CONFIG.payeeName,
      qr_image_url: DEFAULT_PAYMENT_CONFIG.qrImageUrl,
      show_qr: 1,
      updated_at: null,
    }
  );
}

export function sanitizeQrImageUrl(raw: string, strict = true): string {
  const val = raw.trim();
  if (!val) return '';
  if (val.startsWith('//')) {
    if (strict) throw new Error('QR Image URL cannot start with //.');
    return '';
  }
  if (val.startsWith('./') || val.startsWith('/')) {
    return val;
  }
  try {
    const parsed = new URL(val);
    if (parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    // invalid URL
  }
  if (strict) {
    throw new Error('QR Image URL must be a relative path (./images/...) or https:// URL.');
  }
  return '';
}

export async function getPaymentConfig(env: Env): Promise<PaymentConfig> {
  if (!env.DB) return { ...DEFAULT_PAYMENT_CONFIG };
  try {
    const row = await ensurePaymentRow(env.DB);
    return {
      upiId: row.upi_id?.trim() || DEFAULT_PAYMENT_CONFIG.upiId,
      payeeName: row.payee_name?.trim() || DEFAULT_PAYMENT_CONFIG.payeeName,
      qrImageUrl: sanitizeQrImageUrl(row.qr_image_url ?? '', false),
      showQr: Number(row.show_qr) !== 0,
      updatedAt: row.updated_at,
    };
  } catch {
    return { ...DEFAULT_PAYMENT_CONFIG };
  }
}

export async function updatePaymentConfig(
  env: Env,
  input: {
    upiId?: string;
    payeeName?: string;
    qrImageUrl?: string;
    showQr?: boolean;
  }
): Promise<PaymentConfig> {
  if (!env.DB) {
    throw new Error('D1 database is required to save payment settings.');
  }

  const current = await ensurePaymentRow(env.DB);
  const nextUpiId = input.upiId !== undefined ? input.upiId.trim() : current.upi_id;
  const nextPayeeName =
    input.payeeName !== undefined ? input.payeeName.trim() : current.payee_name;

  if (!nextUpiId || !nextUpiId.includes('@')) {
    throw new Error('Valid UPI ID (e.g. 7610232411-4@ybl) is required.');
  }
  if (!nextPayeeName) {
    throw new Error('Account display name is required.');
  }

  // Prevent showing a stale mismatched QR when UPI ID is changed without providing a new QR URL
  let nextQrUrl =
    input.qrImageUrl !== undefined
      ? sanitizeQrImageUrl(input.qrImageUrl, true)
      : sanitizeQrImageUrl(current.qr_image_url ?? '', false);
  if (
    nextUpiId !== current.upi_id &&
    input.qrImageUrl === undefined &&
    current.qr_image_url === DEFAULT_PAYMENT_CONFIG.qrImageUrl
  ) {
    nextQrUrl = '';
  }

  const nextShowQr =
    input.showQr !== undefined ? (input.showQr ? 1 : 0) : current.show_qr;
  const nowIso = new Date().toISOString();

  await env.DB.prepare(
    `UPDATE payment_settings
     SET upi_id = ?, payee_name = ?, qr_image_url = ?, show_qr = ?, updated_at = ?
     WHERE id = 'singleton'`
  )
    .bind(nextUpiId, nextPayeeName, nextQrUrl, nextShowQr, nowIso)
    .run();

  return getPaymentConfig(env);
}
