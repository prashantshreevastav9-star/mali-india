import type { ShippingLocationInput } from './shipping';

const SHIPPING_PREF_KEY = 'mali_india_ship_loc_v1';
const SHIPPING_EVENT = 'mali-india-shipping-location';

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
