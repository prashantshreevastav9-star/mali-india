import type { ShippingLocationInput } from './shipping';

const SHIPPING_PREF_KEY = 'mali_india_ship_loc_v1';
const SHIPPING_EVENT = 'mali-india-shipping-location';

export const CHECKOUT_DRAFT_KEY = 'mali_india_checkout_draft_v1';
export const BOOKING_DRAFT_KEY = 'mali_india_booking_draft_v1';
export const INDORE_DRAFT_KEY = 'mali_india_indore_draft_v1';

export function readFormDraft<T extends object>(key: string): Partial<T> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return typeof parsed === 'object' && parsed !== null ? (parsed as Partial<T>) : {};
  } catch {
    return {};
  }
}

export function writeFormDraft<T extends object>(key: string, draft: Partial<T>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(draft));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearFormDraft(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage errors
  }
}

export function readSavedShippingLocation(): ShippingLocationInput {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(SHIPPING_PREF_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ShippingLocationInput;
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function saveShippingLocation(loc: ShippingLocationInput): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SHIPPING_PREF_KEY, JSON.stringify(loc));
    window.dispatchEvent(new CustomEvent(SHIPPING_EVENT, { detail: loc }));
  } catch {
    // Ignore storage quota errors
  }
}

export function subscribeShippingLocation(
  onUpdate: (loc: ShippingLocationInput) => void
): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = (ev: Event) => {
    const detail = (ev as CustomEvent<ShippingLocationInput>).detail;
    if (detail) onUpdate(detail);
  };
  window.addEventListener(SHIPPING_EVENT, handler);
  return () => window.removeEventListener(SHIPPING_EVENT, handler);
}
