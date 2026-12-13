import { ensureSchema } from './db';
import type { AdminPaymentConfig, Env, PaymentConfig, PaymentProvider } from './types';

export const DEFAULT_PAYMENT_CONFIG: PaymentConfig = {
  provider: 'manual',
  autoVerifyEnabled: false,
  upiId: '7610232411-4@ybl',
  payeeName: 'PRASHANT SHRIVASTAVA',
  qrImageUrl: './images/mali-india-upi-qr.jpg',
  showQr: true,
  updatedAt: null,
};

export interface StoredProviderSecrets {
  paytmMid?: string;
  phonepeClientId?: string;
  phonepeClientSecret?: string;
  phonepeClientVersion?: string;
  phonepeEnvironment?: 'sandbox' | 'production';
}

interface PaymentRow {
  id: string;
  upi_id: string;
  payee_name: string;
  qr_image_url: string;
  show_qr: number;
  provider?: string;
  provider_config_json?: string;
  updated_at: string | null;
}

const VALID_PROVIDERS = new Set<PaymentProvider>(['manual', 'paytm_business', 'phonepe_pg']);

let paymentColumnsReady: Promise<void> | null = null;

async function ensurePaymentColumns(db: D1Database): Promise<void> {
  await ensureSchema(db);
  if (!paymentColumnsReady) {
    paymentColumnsReady = (async () => {
      const info = await db.prepare(`PRAGMA table_info(payment_settings)`).all<{ name: string }>();
      const cols = new Set((info.results ?? []).map((c) => c.name));
      if (!cols.has('provider')) {
        await db
          .prepare(`ALTER TABLE payment_settings ADD COLUMN provider TEXT NOT NULL DEFAULT 'manual'`)
          .run()
          .catch(() => {});
      }
      if (!cols.has('provider_config_json')) {
        await db
          .prepare(
            `ALTER TABLE payment_settings ADD COLUMN provider_config_json TEXT NOT NULL DEFAULT '{}'`
          )
          .run()
          .catch(() => {});
      }
    })().catch((err) => {
      paymentColumnsReady = null;
      throw err;
    });
  }
  await paymentColumnsReady;
}

async function ensurePaymentRow(db: D1Database): Promise<PaymentRow> {
  await ensurePaymentColumns(db);
  await db
    .prepare(
      `INSERT OR IGNORE INTO payment_settings (id, upi_id, payee_name, qr_image_url, show_qr, provider, provider_config_json)
       VALUES ('singleton', ?, ?, ?, 1, 'manual', '{}')`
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
      provider: 'manual',
      provider_config_json: '{}',
      updated_at: null,
    }
  );
}

function parseProvider(raw?: string): PaymentProvider {
  const val = raw?.trim() as PaymentProvider;
  return VALID_PROVIDERS.has(val) ? val : 'manual';
}

function parseSecrets(raw?: string): StoredProviderSecrets {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as StoredProviderSecrets;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function isProviderReady(provider: PaymentProvider, secrets: StoredProviderSecrets): boolean {
  if (provider === 'paytm_business') return Boolean(secrets.paytmMid?.trim());
  if (provider === 'phonepe_pg') {
    return Boolean(secrets.phonepeClientId?.trim() && secrets.phonepeClientSecret?.trim());
  }
  return false;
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
    const provider = parseProvider(row.provider);
    const secrets = parseSecrets(row.provider_config_json);
    return {
      provider,
      autoVerifyEnabled: isProviderReady(provider, secrets),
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

export async function getInternalPaymentProviderState(env: Env): Promise<{
  provider: PaymentProvider;
  secrets: StoredProviderSecrets;
}> {
  if (!env.DB) return { provider: 'manual', secrets: {} };
  const row = await ensurePaymentRow(env.DB);
  return {
    provider: parseProvider(row.provider),
    secrets: parseSecrets(row.provider_config_json),
  };
}

export async function getAdminPaymentConfig(env: Env): Promise<AdminPaymentConfig> {
  if (!env.DB) {
    return {
      ...DEFAULT_PAYMENT_CONFIG,
      paytmMid: '',
      phonepeClientId: '',
      phonepeClientVersion: '1',
      phonepeEnvironment: 'production',
      hasPhonepeSecret: false,
    };
  }
  const row = await ensurePaymentRow(env.DB);
  const provider = parseProvider(row.provider);
  const secrets = parseSecrets(row.provider_config_json);
  return {
    provider,
    autoVerifyEnabled: isProviderReady(provider, secrets),
    upiId: row.upi_id?.trim() || DEFAULT_PAYMENT_CONFIG.upiId,
    payeeName: row.payee_name?.trim() || DEFAULT_PAYMENT_CONFIG.payeeName,
    qrImageUrl: sanitizeQrImageUrl(row.qr_image_url ?? '', false),
    showQr: Number(row.show_qr) !== 0,
    updatedAt: row.updated_at,
    paytmMid: secrets.paytmMid ?? '',
    phonepeClientId: secrets.phonepeClientId ?? '',
    phonepeClientVersion: secrets.phonepeClientVersion ?? '1',
    phonepeEnvironment: secrets.phonepeEnvironment === 'sandbox' ? 'sandbox' : 'production',
    hasPhonepeSecret: Boolean(secrets.phonepeClientSecret?.trim()),
  };
}

export async function updatePaymentConfig(
  env: Env,
  input: {
    upiId?: string;
    payeeName?: string;
    qrImageUrl?: string;
    showQr?: boolean;
    provider?: PaymentProvider;
    paytmMid?: string;
    phonepeClientId?: string;
    phonepeClientSecret?: string;
    phonepeClientVersion?: string;
    phonepeEnvironment?: 'sandbox' | 'production';
    clearProviderSecrets?: boolean;
  }
): Promise<AdminPaymentConfig> {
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

  const nextProvider =
    input.provider !== undefined ? parseProvider(input.provider) : parseProvider(current.provider);

  const curSecrets = input.clearProviderSecrets ? {} : parseSecrets(current.provider_config_json);
  const nextSecrets: StoredProviderSecrets = {
    paytmMid:
      input.paytmMid !== undefined ? input.paytmMid.trim() : (curSecrets.paytmMid ?? ''),
    phonepeClientId:
      input.phonepeClientId !== undefined
        ? input.phonepeClientId.trim()
        : (curSecrets.phonepeClientId ?? ''),
    phonepeClientSecret:
      input.phonepeClientSecret !== undefined && input.phonepeClientSecret.trim()
        ? input.phonepeClientSecret.trim()
        : (curSecrets.phonepeClientSecret ?? ''),
    phonepeClientVersion:
      input.phonepeClientVersion !== undefined
        ? input.phonepeClientVersion.trim() || '1'
        : (curSecrets.phonepeClientVersion ?? '1'),
    phonepeEnvironment:
      input.phonepeEnvironment !== undefined
        ? input.phonepeEnvironment
        : (curSecrets.phonepeEnvironment ?? 'production'),
  };

  if (nextProvider === 'paytm_business' && !nextSecrets.paytmMid) {
    throw new Error('Paytm Merchant ID (MID) is required when using Paytm for Business.');
  }
  if (
    nextProvider === 'phonepe_pg' &&
    (!nextSecrets.phonepeClientId || !nextSecrets.phonepeClientSecret)
  ) {
    throw new Error('PhonePe Client ID and Client Secret are required for PhonePe PG.');
  }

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
     SET upi_id = ?, payee_name = ?, qr_image_url = ?, show_qr = ?, provider = ?, provider_config_json = ?, updated_at = ?
     WHERE id = 'singleton'`
  )
    .bind(
      nextUpiId,
      nextPayeeName,
      nextQrUrl,
      nextShowQr,
      nextProvider,
      JSON.stringify(nextSecrets),
      nowIso
    )
    .run();

  return getAdminPaymentConfig(env);
}
