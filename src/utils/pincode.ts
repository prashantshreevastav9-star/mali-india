import type { Language } from '../i18n/LanguageContext';

export interface PincodeResult {
  valid: boolean;
  isIndore: boolean;
  headline: string;
  detail: string;
  source?: 'api' | 'fallback';
  city?: string;
  state?: string;
  area?: string;
  etaLabel?: string;
}

const PIN_FORMAT_RE = /^[1-8][0-9]{5}$/;

const METRO_PREFIXES = new Set([
  '110', // Delhi
  '122', // Gurugram
  '160', // Chandigarh
  '201', // Noida / Ghaziabad
  '302', // Jaipur
  '380', // Ahmedabad
  '400', // Mumbai
  '411', // Pune
  '500', // Hyderabad
  '560', // Bengaluru
  '600', // Chennai
  '700', // Kolkata
]);

interface IndiaPostOffice {
  Name?: string;
  DeliveryStatus?: string;
  District?: string;
  Division?: string;
  Block?: string;
  State?: string;
}

interface IndiaPostApiResponse {
  Status?: string;
  Message?: string;
  PostOffice?: IndiaPostOffice[] | null;
}

function getDeliveryEta(cleaned: string, lang: Language): string {
  if (cleaned.startsWith('452')) {
    if (lang === 'hi') return 'सेम-डे / नेक्स्ट-डे (इंदौर वैन)';
    if (lang === 'hinglish') return 'Same-Day / Next-Day (Indore Van)';
    return 'Same-Day / Next-Day (Indore Van)';
  }

  const p3 = cleaned.slice(0, 3);
  const n3 = Number(p3);
  const p2 = cleaned.slice(0, 2);

  // Madhya Pradesh regional express (450–488)
  if (n3 >= 450 && n3 <= 488) {
    if (lang === 'hi') return '1–2 कार्यदिवस (म.प्र. एक्सप्रेस)';
    if (lang === 'hinglish') return '1–2 Business Days (MP Express)';
    return '1–2 business days (MP Express)';
  }

  // Metro hubs
  if (METRO_PREFIXES.has(p3)) {
    if (lang === 'hi') return '2–4 कार्यदिवस (मेट्रो एयर/एक्सप्रेस)';
    if (lang === 'hinglish') return '2–4 Business Days (Metro Express)';
    return '2–4 business days (Metro Express)';
  }

  // North-East, J&K / Ladakh, Andaman islands
  if (p2 === '78' || p2 === '79' || p2 === '18' || p2 === '19' || p3 === '744') {
    if (lang === 'hi') return '5–7 कार्यदिवस (लंबी दूरी कूरियर)';
    if (lang === 'hinglish') return '5–7 Business Days';
    return '5–7 business days';
  }

  if (lang === 'hi') return '3–5 कार्यदिवस (पैन-इंडिया कूरियर)';
  if (lang === 'hinglish') return '3–5 Business Days (Pan-India)';
  return '3–5 business days (Pan-India)';
}

function getInvalidFormatResult(lang: Language): PincodeResult {
  if (lang === 'hi') {
    return {
      valid: false,
      isIndore: false,
      source: 'fallback',
      headline: 'कृपया सही 6-अंकीय भारतीय पिनकोड दर्ज करें',
      detail: 'भारतीय पिनकोड 1–8 से शुरू होने वाले 6 अंकों के होते हैं (जैसे विजय नगर, इंदौर: 452010)।',
    };
  }
  if (lang === 'hinglish') {
    return {
      valid: false,
      isIndore: false,
      source: 'fallback',
      headline: 'Sahi 6-digit Indian pincode enter karein',
      detail: 'Indian pincode 1–8 se start hone wale 6 digits ka hota hai (jaise Vijay Nagar, Indore: 452010).',
    };
  }
  return {
    valid: false,
    isIndore: false,
    source: 'fallback',
    headline: 'Enter a valid 6-digit Indian pincode',
    detail:
      'Indian postal codes contain 6 digits starting with 1–8 (e.g., 452010 for Vijay Nagar, Indore).',
  };
}

function getNotFoundResult(cleaned: string, lang: Language): PincodeResult {
  if (lang === 'hi') {
    return {
      valid: false,
      isIndore: false,
      source: 'api',
      headline: `पिनकोड ${cleaned} इंडिया पोस्ट रिकॉर्ड में नहीं मिला`,
      detail: 'कृपया सही 6-अंकीय भारतीय पिनकोड जांच कर दोबारा दर्ज करें (उदा. 452010, 453441, 411038)।',
    };
  }
  if (lang === 'hinglish') {
    return {
      valid: false,
      isIndore: false,
      source: 'api',
      headline: `Pincode ${cleaned} India Post me nahi mila`,
      detail: 'Kripya sahi 6-digit Indian pincode check karke dobara daalein (e.g. 452010, 453441, 411038).',
    };
  }
  return {
    valid: false,
    isIndore: false,
    source: 'api',
    headline: `Pincode ${cleaned} was not found in India Post`,
    detail: 'Please double-check your 6-digit postal code (e.g., 452010, 453441, 411038).',
  };
}

export function checkIndianPincode(
  rawCode: string,
  indoreOnlyProduct = false,
  lang: Language = 'en'
): PincodeResult {
  const cleaned = rawCode.trim();
  if (!PIN_FORMAT_RE.test(cleaned)) {
    return getInvalidFormatResult(lang);
  }

  const etaLabel = getDeliveryEta(cleaned, lang);

  if (cleaned.startsWith('452')) {
    if (lang === 'hi') {
      return {
        valid: true,
        isIndore: true,
        source: 'fallback',
        city: 'Indore',
        state: 'Madhya Pradesh',
        etaLabel,
        headline: `इंदौर लोकल डिलीवरी: ${etaLabel}`,
        detail:
          'विजय नगर, इंदौर से माली इंडिया की सीधी सुरक्षित हैंड-डिलीवरी द्वारा भेजा जाता है।',
      };
    }
    if (lang === 'hinglish') {
      return {
        valid: true,
        isIndore: true,
        source: 'fallback',
        city: 'Indore',
        state: 'Madhya Pradesh',
        etaLabel,
        headline: `Indore Local Delivery: ${etaLabel}`,
        detail:
          'Vijay Nagar, Indore se Mali India ki direct safe hand-delivery se bheja jaata hai — bade gamle aur glass bowl ke saath.',
      };
    }
    return {
      valid: true,
      isIndore: true,
      source: 'fallback',
      city: 'Indore',
      state: 'Madhya Pradesh',
      etaLabel,
      headline: `Indore Local Delivery: ${etaLabel}`,
      detail:
        'Fulfilled directly via Mali India courier from Vijay Nagar, Indore with safe hand-delivery.',
    };
  }

  if (lang === 'hi') {
    return {
      valid: true,
      isIndore: false,
      source: 'fallback',
      etaLabel,
      headline: indoreOnlyProduct
        ? 'कांच बाउल व बड़े 8" गमले केवल इंदौर (452xxx) में डिलीवर होते हैं'
        : `पैन-इंडिया डिलीवरी: ${etaLabel}`,
      detail: indoreOnlyProduct
        ? 'यह नाजुक कांच बाउल या भारी 8" गमला केवल इंदौर (452xxx) के लिए है। मजबूत कोको-प्लग पौधे, शुद्ध जैविक खाद व गार्डन केयर उत्पाद आपके पिनकोड पर आराम से डिलीवर होते हैं!'
        : 'इंदौर से हवादार कोको-प्लग स्लीव और नमी-सील्ड क्राफ्ट पैकिंग में सुरक्षित भेजा जाता है।',
    };
  }

  if (lang === 'hinglish') {
    return {
      valid: true,
      isIndore: false,
      source: 'fallback',
      etaLabel,
      headline: indoreOnlyProduct
        ? 'Glass Bowl aur Bade 8" Gamle sirf Indore (452xxx) me deliver hote hain'
        : `Pan-India Delivery: ${etaLabel}`,
      detail: indoreOnlyProduct
        ? 'Ye delicate glass bowl ya bhari 8" gamla sirf Indore (452xxx) ke liye hai. Hardy Coco-Plug plants, Asli Organic Khaad aur Garden Care Products aapke pincode par aaram se deliver hote hain!'
        : 'Indore se ventilated coco-plug sleeves aur moisture-sealed kraft pouches me safe dispatch hota hai.',
    };
  }

  return {
    valid: true,
    isIndore: false,
    source: 'fallback',
    etaLabel,
    headline: indoreOnlyProduct
      ? 'Glass Bowls & Heavy 8" Pots Deliver Exclusively in Indore (452xxx)'
      : `Pan-India Delivery: ${etaLabel}`,
    detail: indoreOnlyProduct
      ? 'This fragile glass arrangement or heavy 8" pot is restricted to Indore local dispatch (452xxx). Hardy Coco-Plug plants, pure organic compost & plant care essentials deliver across India!'
      : 'Dispatched safely from Indore in breathable moisture-balanced coco-plug sleeves and kraft pouches.',
  };
}

export async function lookupIndianPincode(
  rawCode: string,
  indoreOnlyProduct = false,
  lang: Language = 'en',
  externalSignal?: AbortSignal
): Promise<PincodeResult> {
  const cleaned = rawCode.trim();
  if (!PIN_FORMAT_RE.test(cleaned)) {
    return getInvalidFormatResult(lang);
  }

  const fallback = checkIndianPincode(cleaned, indoreOnlyProduct, lang);
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 4500);

  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      window.clearTimeout(timeoutId);
      throw new DOMException('Aborted', 'AbortError');
    }
    externalSignal.addEventListener('abort', onExternalAbort, { once: true });
  }

  try {
    const res = await fetch(`https://api.postalpincode.in/pincode/${cleaned}`, {
      signal: controller.signal,
    });
    if (!res.ok) {
      return fallback;
    }
    const payload = (await res.json()) as IndiaPostApiResponse[];
    const first = Array.isArray(payload) ? payload[0] : undefined;
    if (!first) {
      return fallback;
    }

    if (first.Status === 'Error' || !Array.isArray(first.PostOffice) || first.PostOffice.length === 0) {
      return getNotFoundResult(cleaned, lang);
    }

    const deliveryOffice =
      first.PostOffice.find((po) => po.DeliveryStatus === 'Delivery') ?? first.PostOffice[0];
    const area = deliveryOffice?.Name?.trim() || undefined;
    const district = deliveryOffice?.District?.trim() || undefined;
    const state = deliveryOffice?.State?.trim() || undefined;
    const isIndore = cleaned.startsWith('452');
    const etaLabel = getDeliveryEta(cleaned, lang);
    const placeLine = [area, district, state].filter(Boolean).join(', ');

    if (indoreOnlyProduct && !isIndore) {
      return {
        ...fallback,
        source: 'api',
        city: district,
        state,
        area,
        etaLabel,
        detail: placeLine
          ? `${placeLine} — ${fallback.detail}`
          : fallback.detail,
      };
    }

    if (lang === 'hi') {
      return {
        valid: true,
        isIndore,
        source: 'api',
        city: district,
        state,
        area,
        etaLabel,
        headline: `${placeLine} • ${etaLabel}`,
        detail: isIndore
          ? 'विजय नगर, इंदौर से माली इंडिया की सीधी सुरक्षित हैंड-डिलीवरी उपलब्ध है।'
          : 'इंडिया पोस्ट पिनकोड सत्यापित — हवादार कोको-प्लग स्लीव व सुरक्षित पैकिंग में डिस्पैच।',
      };
    }

    if (lang === 'hinglish') {
      return {
        valid: true,
        isIndore,
        source: 'api',
        city: district,
        state,
        area,
        etaLabel,
        headline: `${placeLine} • ${etaLabel}`,
        detail: isIndore
          ? 'Vijay Nagar, Indore se Mali India ki direct safe hand-delivery available hai.'
          : 'India Post pincode verified — breathable coco-plug sleeves aur moisture-sealed kraft pouches me dispatch.',
      };
    }

    return {
      valid: true,
      isIndore,
      source: 'api',
      city: district,
      state,
      area,
      etaLabel,
      headline: `${placeLine} • ${etaLabel}`,
      detail: isIndore
        ? 'Direct safe hand-delivery available from Vijay Nagar, Indore.'
        : 'India Post verified — dispatched in breathable moisture-balanced coco-plug sleeves & kraft pouches.',
    };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError' && externalSignal?.aborted) {
      throw err;
    }
    return fallback;
  } finally {
    window.clearTimeout(timeoutId);
    if (externalSignal) {
      externalSignal.removeEventListener('abort', onExternalAbort);
    }
  }
}
