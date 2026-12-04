import type { Env } from './types';

const TOKEN_VERSION = 'v1';
const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;

async function signPayload(payload: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(payload));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function createAdminToken(secret: string): Promise<{ token: string; expiresAt: string }> {
  const exp = Date.now() + TOKEN_TTL_MS;
  const payload = `${TOKEN_VERSION}.${exp}`;
  const sig = await signPayload(payload, secret);
  return {
    token: `${payload}.${sig}`,
    expiresAt: new Date(exp).toISOString(),
  };
}

export async function verifyAdminRequest(
  request: Request,
  env: Env
): Promise<{ ok: true } | { ok: false; status: number; error: string }> {
  const secret = env.ADMIN_PASSWORD?.trim();
  if (!secret) {
    return {
      ok: false,
      status: 503,
      error:
        'ADMIN_PASSWORD secret is not configured in Cloudflare Worker Settings -> Runtime variables and secrets.',
    };
  }

  const header = request.headers.get('authorization') ?? '';
  if (!header.startsWith('Bearer ')) {
    return { ok: false, status: 401, error: 'Admin login required.' };
  }

  const token = header.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== TOKEN_VERSION) {
    return { ok: false, status: 401, error: 'Invalid admin session token.' };
  }

  const exp = Number(parts[1]);
  if (!Number.isFinite(exp) || exp < Date.now()) {
    return { ok: false, status: 401, error: 'Admin session expired. Please log in again.' };
  }

  const expectedSig = await signPayload(`${parts[0]}.${parts[1]}`, secret);
  if (!constantTimeEqual(parts[2], expectedSig)) {
    return { ok: false, status: 401, error: 'Invalid admin session signature.' };
  }

  return { ok: true };
}
