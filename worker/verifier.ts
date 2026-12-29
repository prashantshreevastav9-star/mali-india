import { validateUpiUtrInput } from '../src/utils/validation';
import { isUpiUtrAlreadyUsed } from './guard';
import { fetchWithTimeout } from './http';
import { getInternalPaymentProviderState } from './payment';
import type { Env, PaymentProvider } from './types';

export interface ProviderVerificationOutcome {
  verified: boolean;
  provider: PaymentProvider;
  utr?: string;
  reason?: string;
}

function toPaise(amountInr: number): number {
  return Math.round(Number(amountInr) * 100);
}

/**
 * Checks Paytm for Business merchant status via order reference (`tr=<orderRef>` in UPI QR).
 * Strictly enforces TXN_SUCCESS, exact order ref match, exact paise amount, INR currency, and non-duplicate UTR.
 */
async function checkPaytmBusinessStatus(
  mid: string,
  orderRef: string,
  expectedInr: number,
  table: 'orders' | 'bookings',
  env: Env
): Promise<ProviderVerificationOutcome> {
  if (!mid.trim()) {
    return { verified: false, provider: 'paytm_business', reason: 'Paytm MID not configured.' };
  }
  const url = `https://securegw.paytm.in/merchant-status/getTxnStatus?JsonData=${encodeURIComponent(
    JSON.stringify({ MID: mid.trim(), ORDERID: orderRef })
  )}`;

  try {
    const res = await fetchWithTimeout(url, { headers: { accept: 'application/json' } }, 8000);
    if (!res.ok) {
      return { verified: false, provider: 'paytm_business', reason: `HTTP ${res.status}` };
    }
    const data = (await res.json()) as Record<string, unknown>;
    if (data.STATUS !== 'TXN_SUCCESS') {
      return { verified: false, provider: 'paytm_business', reason: 'Payment pending.' };
    }
    if (data.ORDERID !== orderRef) {
      return { verified: false, provider: 'paytm_business', reason: 'Order reference mismatch.' };
    }
    const rawAmt = String(data.TXNAMOUNT ?? '');
    if (!/^\d+(?:\.\d{1,2})?$/.test(rawAmt) || toPaise(Number(rawAmt)) !== toPaise(expectedInr)) {
      return { verified: false, provider: 'paytm_business', reason: 'Amount mismatch.' };
    }
    if (data.CURRENCY && data.CURRENCY !== 'INR') {
      return { verified: false, provider: 'paytm_business', reason: 'Currency mismatch.' };
    }

    const rawUtr = String(data.BANKTXNID ?? data.TXNID ?? '').trim();
    const utrCheck = validateUpiUtrInput(rawUtr);
    const cleanUtr = utrCheck.valid ? utrCheck.normalized : rawUtr.toUpperCase();
    if (!cleanUtr) {
      return { verified: false, provider: 'paytm_business', reason: 'Missing transaction reference.' };
    }

    if (env.DB && (await isUpiUtrAlreadyUsed(env.DB, cleanUtr, { table, id: orderRef }))) {
      return { verified: false, provider: 'paytm_business', reason: 'Duplicate transaction reference.' };
    }

    return { verified: true, provider: 'paytm_business', utr: cleanUtr };
  } catch {
    return { verified: false, provider: 'paytm_business', reason: 'Provider check timed out.' };
  }
}

/**
 * Checks Official PhonePe Standard Checkout v2 OAuth order status.
 * Strictly enforces state=COMPLETED, exact merchantOrderId, exact paise amount, INR currency, and unique UTR.
 */
async function checkPhonePePgStatus(
  opts: {
    clientId: string;
    clientSecret: string;
    clientVersion: string;
    environment: 'sandbox' | 'production';
  },
  orderRef: string,
  expectedInr: number,
  table: 'orders' | 'bookings',
  env: Env
): Promise<ProviderVerificationOutcome> {
  if (!opts.clientId.trim() || !opts.clientSecret.trim()) {
    return { verified: false, provider: 'phonepe_pg', reason: 'PhonePe PG credentials missing.' };
  }

  const tokenUrl =
    opts.environment === 'production'
      ? 'https://api.phonepe.com/apis/identity-manager/v1/oauth/token'
      : 'https://api-preprod.phonepe.com/apis/pg-sandbox/v1/oauth/token';
  const baseUrl =
    opts.environment === 'production'
      ? 'https://api.phonepe.com/apis/pg'
      : 'https://api-preprod.phonepe.com/apis/pg-sandbox';

  try {
    const authRes = await fetchWithTimeout(tokenUrl, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded', accept: 'application/json' },
      body: new URLSearchParams({
        client_id: opts.clientId.trim(),
        client_version: opts.clientVersion.trim() || '1',
        client_secret: opts.clientSecret.trim(),
        grant_type: 'client_credentials',
      }).toString(),
    }, 8000);
    if (!authRes.ok) {
      return { verified: false, provider: 'phonepe_pg', reason: 'PhonePe OAuth failed.' };
    }
    const authJson = (await authRes.json()) as { access_token?: string };
    const accessToken = authJson.access_token;
    if (!accessToken) {
      return { verified: false, provider: 'phonepe_pg', reason: 'PhonePe access token missing.' };
    }

    const statusRes = await fetchWithTimeout(
      `${baseUrl}/checkout/v2/order/${encodeURIComponent(orderRef)}/status?details=false`,
      {
        headers: {
          accept: 'application/json',
          authorization: `O-Bearer ${accessToken}`,
        },
      },
      8000
    );
    if (!statusRes.ok) {
      return { verified: false, provider: 'phonepe_pg', reason: `HTTP ${statusRes.status}` };
    }

    const data = (await statusRes.json()) as {
      state?: string;
      merchantOrderId?: string;
      orderId?: string;
      amount?: number | string;
      currency?: string;
      paymentDetails?: Array<{
        state?: string;
        transactionId?: string;
        rail?: { utr?: string };
      }>;
    };

    if (data.state !== 'COMPLETED') {
      return { verified: false, provider: 'phonepe_pg', reason: 'Payment pending.' };
    }
    if (data.merchantOrderId !== orderRef) {
      return { verified: false, provider: 'phonepe_pg', reason: 'Order ID mismatch.' };
    }
    if (Number(data.amount) !== toPaise(expectedInr)) {
      return { verified: false, provider: 'phonepe_pg', reason: 'Amount mismatch.' };
    }
    if (data.currency && data.currency !== 'INR') {
      return { verified: false, provider: 'phonepe_pg', reason: 'Currency mismatch.' };
    }

    const completedPayment = (data.paymentDetails ?? []).find((d) => d.state === 'COMPLETED');
    const rawUtr = String(
      completedPayment?.rail?.utr ?? completedPayment?.transactionId ?? data.orderId ?? ''
    ).trim();
    if (!rawUtr) {
      return { verified: false, provider: 'phonepe_pg', reason: 'Missing transaction reference.' };
    }

    const cleanUtr = rawUtr.toUpperCase();
    if (env.DB && (await isUpiUtrAlreadyUsed(env.DB, cleanUtr, { table, id: orderRef }))) {
      return { verified: false, provider: 'phonepe_pg', reason: 'Duplicate transaction reference.' };
    }

    return { verified: true, provider: 'phonepe_pg', utr: cleanUtr };
  } catch {
    return { verified: false, provider: 'phonepe_pg', reason: 'PhonePe verification timed out.' };
  }
}

export async function verifyPaymentWithConfiguredProvider(
  env: Env,
  params: { table: 'orders' | 'bookings'; refId: string; expectedInr: number }
): Promise<ProviderVerificationOutcome> {
  const { provider, secrets } = await getInternalPaymentProviderState(env);
  if (provider === 'paytm_business') {
    return checkPaytmBusinessStatus(
      secrets.paytmMid ?? '',
      params.refId,
      params.expectedInr,
      params.table,
      env
    );
  }
  if (provider === 'phonepe_pg') {
    return checkPhonePePgStatus(
      {
        clientId: secrets.phonepeClientId ?? '',
        clientSecret: secrets.phonepeClientSecret ?? '',
        clientVersion: secrets.phonepeClientVersion ?? '1',
        environment: secrets.phonepeEnvironment === 'sandbox' ? 'sandbox' : 'production',
      },
      params.refId,
      params.expectedInr,
      params.table,
      env
    );
  }
  return { verified: false, provider: 'manual' };
}
