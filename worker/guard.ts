import { ensureSchema } from './db';
import type { Env } from './types';

const FORM_TOKEN_VERSION = 'fg1';
const FORM_TOKEN_MAX_AGE_MS = 2 * 60 * 60 * 1000;
const MIN_HUMAN_SUBMIT_MS = 900;

export const HTML_CSP_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "connect-src 'self' https://api.postalpincode.in https://cloudflareinsights.com",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

export const BASE_SECURITY_HEADERS: Record<string, string> = {
  'strict-transport-security': 'max-age=31536000; includeSubDomains',
  'x-frame-options': 'DENY',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'cross-origin-opener-policy': 'same-origin-allow-popups',
};

export function applySecurityHeaders(response: Response, includeCsp = false): Response {
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(BASE_SECURITY_HEADERS)) {
    headers.set(k, v);
  }
  if (includeCsp) {
    headers.set('content-security-policy', HTML_CSP_POLICY);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function constantTimeEqualStr(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function getFormSigningSecret(env: Env): string | null {
  const adminSecret = env.ADMIN_PASSWORD?.trim();
  if (!adminSecret) return null;
  return `mali-form-guard-v1:${adminSecret}`;
}

async function hmacHex(secret: string, data: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(data));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function isAllowedOriginUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.toLowerCase();
    if (host === 'maliindia.com' || host === 'www.maliindia.com') {
      return parsed.protocol === 'https:';
    }
    if (host.endsWith('.workers.dev')) {
      return parsed.protocol === 'https:';
    }
    if (host === 'localhost' || host === '127.0.0.1') {
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    }
    return false;
  } catch {
    return false;
  }
}

export function verifyWriteOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (origin === 'null') {
    return false;
  }
  if (origin) {
    return isAllowedOriginUrl(origin);
  }
  const referer = request.headers.get('referer');
  if (referer) {
    return isAllowedOriginUrl(referer);
  }
  return true;
}

export async function createFormChallengeToken(
  env: Env
): Promise<{ token: string; minDelayMs: number; issuedAt: number }> {
  const now = Date.now();
  const secret = getFormSigningSecret(env);
  if (!secret) {
    return { token: `dev.${now}`, minDelayMs: 0, issuedAt: now };
  }

  const nonceBytes = new Uint8Array(12);
  crypto.getRandomValues(nonceBytes);
  const nonceHex = Array.from(nonceBytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  const payload = `${FORM_TOKEN_VERSION}.${now}.${nonceHex}`;
  const sig = await hmacHex(secret, payload);
  return {
    token: `${payload}.${sig}`,
    minDelayMs: MIN_HUMAN_SUBMIT_MS,
    issuedAt: now,
  };
}

export interface VerifiedFormGuard {
  ok: true;
  nonceKey: string | null;
}

export interface FailedFormGuard {
  ok: false;
  status: number;
  error: string;
  code: string;
}

export async function verifyFormSubmissionGuard(
  request: Request,
  env: Env,
  body: Record<string, unknown>
): Promise<VerifiedFormGuard | FailedFormGuard> {
  if (!verifyWriteOrigin(request)) {
    return {
      ok: false,
      status: 403,
      error: 'Cross-origin request blocked for security.',
      code: 'ORIGIN_BLOCKED',
    };
  }

  const honeypot = body._hp;
  if (typeof honeypot === 'string' && honeypot.trim().length > 0) {
    return {
      ok: false,
      status: 403,
      error: 'Submission rejected by automated spam shield.',
      code: 'SPAM_DETECTED',
    };
  }

  const secret = getFormSigningSecret(env);
  if (!secret) {
    const reqHost = (() => {
      try {
        return new URL(request.url).hostname.toLowerCase();
      } catch {
        return '';
      }
    })();
    if (reqHost === 'maliindia.com' || reqHost === 'www.maliindia.com') {
      return {
        ok: false,
        status: 503,
        error: 'Security verification is temporarily unavailable. Please retry shortly.',
        code: 'FORM_TOKEN_INVALID',
      };
    }
    return { ok: true, nonceKey: null };
  }

  const token = typeof body._formToken === 'string' ? body._formToken.trim() : '';
  const parts = token.split('.');
  if (parts.length !== 4 || parts[0] !== FORM_TOKEN_VERSION) {
    return {
      ok: false,
      status: 403,
      error: 'Security verification check missing or outdated. Please refresh and submit again.',
      code: 'FORM_TOKEN_INVALID',
    };
  }

  const issuedAt = Number(parts[1]);
  const nonceHex = parts[2];
  const providedSig = parts[3];

  if (!Number.isFinite(issuedAt) || !/^[a-f0-9]{24}$/.test(nonceHex)) {
    return {
      ok: false,
      status: 403,
      error: 'Invalid security verification token. Please refresh and retry.',
      code: 'FORM_TOKEN_INVALID',
    };
  }

  const expectedSig = await hmacHex(secret, `${parts[0]}.${parts[1]}.${nonceHex}`);
  if (!constantTimeEqualStr(providedSig, expectedSig)) {
    return {
      ok: false,
      status: 403,
      error: 'Security token mismatch. Please reload the page and retry.',
      code: 'FORM_TOKEN_INVALID',
    };
  }

  const ageMs = Date.now() - issuedAt;
  if (ageMs < 0 || ageMs > FORM_TOKEN_MAX_AGE_MS) {
    return {
      ok: false,
      status: 403,
      error: 'Your checkout session expired. Please refresh and submit again.',
      code: 'FORM_TOKEN_INVALID',
    };
  }

  if (ageMs < MIN_HUMAN_SUBMIT_MS) {
    return {
      ok: false,
      status: 429,
      error: 'Please wait a moment and submit again.',
      code: 'SUBMIT_TOO_FAST',
    };
  }

  const nonceKey = `nonce:${nonceHex}`;
  if (env.DB) {
    await ensureSchema(env.DB);
    const used = await env.DB.prepare(`SELECT key FROM rate_limits WHERE key = ? LIMIT 1`)
      .bind(nonceKey)
      .first<{ key: string }>();
    if (used) {
      return {
        ok: false,
        status: 403,
        error: 'Security token already used. Please click submit again cleanly.',
        code: 'FORM_TOKEN_USED',
      };
    }
  }

  return { ok: true, nonceKey };
}

/**
 * Atomically marks a form challenge token as spent so it cannot be replayed by scripts.
 */
export async function consumeFormNonce(
  db: D1Database | undefined,
  nonceKey: string | null
): Promise<boolean> {
  if (!db || !nonceKey) return true;
  await ensureSchema(db);
  const res = await db
    .prepare(
      `INSERT OR IGNORE INTO rate_limits (key, count, window_start) VALUES (?, 1, ?)`
    )
    .bind(nonceKey, Date.now())
    .run();
  return Boolean(res.meta.changes);
}

export async function isUpiUtrAlreadyUsed(
  db: D1Database,
  normalizedUtr: string,
  exclude?: { table: 'orders' | 'bookings'; id: string }
): Promise<boolean> {
  await ensureSchema(db);
  const excludeOrder = exclude?.table === 'orders' ? exclude.id : '';
  const excludeBooking = exclude?.table === 'bookings' ? exclude.id : '';
  const [orderHit, bookingHit] = await Promise.all([
    db
      .prepare(
        `SELECT id FROM orders WHERE UPPER(REPLACE(upi_utr, ' ', '')) = ? AND id != ? LIMIT 1`
      )
      .bind(normalizedUtr, excludeOrder)
      .first<{ id: string }>(),
    db
      .prepare(
        `SELECT id FROM bookings WHERE UPPER(REPLACE(upi_utr, ' ', '')) = ? AND id != ? LIMIT 1`
      )
      .bind(normalizedUtr, excludeBooking)
      .first<{ id: string }>(),
  ]);
  return Boolean(orderHit || bookingHit);
}
