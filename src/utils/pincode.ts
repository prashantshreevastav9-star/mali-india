import type { Language } from '../i18n/LanguageContext';

export interface PincodeResult {
  valid: boolean;
  isIndore: boolean;
  headline: string;
  detail: string;
}

export function checkIndianPincode(
  rawCode: string,
  indoreOnlyProduct = false,
  lang: Language = 'en'
): PincodeResult {
  const cleaned = rawCode.trim();
  if (!/^[1-8][0-9]{5}$/.test(cleaned)) {
    return lang === 'hi'
      ? {
          valid: false,
          isIndore: false,
          headline: 'कृपया सही 6-अंकीय भारतीय पिनकोड दर्ज करें',
          detail: 'भारतीय पिनकोड 1–8 से शुरू होने वाले 6 अंकों के होते हैं (जैसे विजय नगर, इंदौर: 452010)।',
        }
      : {
          valid: false,
          isIndore: false,
          headline: 'Enter a valid 6-digit Indian pincode',
          detail:
            'Indian postal codes have 6 digits starting from 1–8 (e.g., 452010 for Vijay Nagar, Indore).',
        };
  }

  if (cleaned.startsWith('452')) {
    return lang === 'hi'
      ? {
          valid: true,
          isIndore: true,
          headline: 'इंदौर लोकल डिलीवरी: बड़े जीवित गमलों सहित सेम-डे / नेक्स्ट-डे उपलब्ध',
          detail:
            'विजय नगर, इंदौर से माली इंडिया की सीधी सुरक्षित हैंड-डिलीवरी द्वारा भेजा जाता है।',
        }
      : {
          valid: true,
          isIndore: true,
          headline: 'Indore Local Delivery: Same-Day / Next-Day available including Large Live Pots',
          detail:
            'Covered directly by Mali India Indore dispatch from Vijay Nagar. Safe hand-delivery with zero courier jostling.',
        };
  }

  if (lang === 'hi') {
    return {
      valid: true,
      isIndore: false,
      headline: indoreOnlyProduct
        ? 'कांच बाउल व बड़े 8" गमले केवल इंदौर (452xxx) में डिलीवर होते हैं'
        : 'पैन-इंडिया डिलीवरी 3–5 कार्यदिवसों में (कोको-प्लग पौधे, खाद व बीज)',
      detail: indoreOnlyProduct
        ? 'यह नाजुक कांच बाउल या भारी 8" गमला केवल इंदौर (452xxx) के लिए है। मजबूत कोको-प्लग पौधे (तुलसी, मीठी नीम, मोगरा आदि), असली खाद व देसी बीज आपके पिनकोड पर आराम से डिलीवर होते हैं!'
        : 'इंदौर से हवादार कोको-प्लग स्लीव और नमी-सील्ड क्राफ्ट पैकिंग में सुरक्षित भेजा जाता है।',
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
