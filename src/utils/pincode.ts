export interface PincodeResult {
  valid: boolean;
  isIndore: boolean;
  headline: string;
  detail: string;
}

export function checkIndianPincode(rawCode: string, indoreOnlyProduct = false): PincodeResult {
  const cleaned = rawCode.trim();
  if (!/^[1-8][0-9]{5}$/.test(cleaned)) {
    return {
      valid: false,
      isIndore: false,
      headline: 'Enter a valid 6-digit Indian pincode',
      detail:
        'Indian postal codes have 6 digits starting from 1–8 (e.g., 452010 for Vijay Nagar, Indore).',
    };
  }

  if (cleaned.startsWith('452')) {
    return {
      valid: true,
      isIndore: true,
      headline: 'Indore Local Delivery: Same-Day / Next-Day available including Large Live Pots',
      detail:
        'Covered directly by Mali India Indore dispatch from Vijay Nagar. Safe hand-delivery with zero courier jostling.',
    };
  }

  return {
    valid: true,
    isIndore: false,
    headline: indoreOnlyProduct
      ? 'Glass Bowl & Large Potted Specimens Deliver Only in Indore (452xxx)'
      : 'Pan-India Delivery in 3–5 business days (Coco-Plug Live Plants, Khaad & Seeds)',
    detail: indoreOnlyProduct
      ? 'This delicate glass bowl or 8" heavy pot is exclusive to Indore (452xxx). Hardy Coco-Plug plants (Tulsi, Meethi Neem, Mogra, etc.), Organic Khaad & Seeds deliver smoothly to your pincode!'
      : 'Dispatched safely from Indore in moisture-balanced ventilated coco-plug sleeves and kraft pouches.',
  };
}
