export const ORDER_STATUSES = [
  'pending',
  'confirmed',
  'packed',
  'dispatched',
  'delivered',
  'cancelled',
] as const;

export const BOOKING_STATUSES = [
  'pending',
  'confirmed',
  'completed',
  'cancelled',
] as const;

export const ENQUIRY_STATUSES = [
  'new',
  'contacted',
  'scheduled',
  'active',
  'closed',
] as const;

import { isValidIndianMobile } from '../src/utils/validation';
import { BASE_SECURITY_HEADERS } from './guard';

export function jsonResponse(
  data: unknown,
  status = 200,
  cacheControl = 'no-store'
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...BASE_SECURITY_HEADERS,
      'x-robots-tag': 'noindex, nofollow',
      'content-type': 'application/json; charset=utf-8',
      'cache-control': cacheControl,
    },
  });
}

export function errorResponse(
  message: string,
  status = 400,
  extra?: Record<string, unknown>
): Response {
  return jsonResponse({ ok: false, error: message, ...extra }, status);
}

export async function parseJsonBody<T>(request: Request): Promise<T | null> {
  try {
    const contentLength = Number(request.headers.get('content-length') ?? '0');
    if (contentLength > 256_000) return null;
    const text = await request.text();
    if (!text || text.length > 256_000) return null;
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

export function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

export function cleanMultiline(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export function normalizePhoneLast10(
  phone: unknown,
  requireIndianMobile = false
): string {
  if (typeof phone !== 'string') return '';
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10) return '';
  const last10 = digits.slice(-10);
  if (requireIndianMobile && !isValidIndianMobile(last10)) {
    return '';
  }
  return last10;
}

/**
 * Wraps outbound third-party API requests with a strict timeout so stalled upstreams
 * (Meta, Google Places, Paytm, PhonePe, Telegram) never hang Worker requests.
 */
export function fetchWithTimeout(
  url: string,
  init: RequestInit = {},
  timeoutMs = 8000
): Promise<Response> {
  const signal = init.signal ?? AbortSignal.timeout(timeoutMs);
  return fetch(url, { ...init, signal });
}
