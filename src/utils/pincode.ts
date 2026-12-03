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
    if (lang === 'hi') {
      return {
        valid: false,
        isIndore: false,
        headline: 'कृपया सही 6-अंकीय भारतीय पिनकोड दर्ज करें',
        detail: 'भारतीय पिनकोड 1–8 से शुरू होने वाले 6 अंकों के होते हैं (जैसे विजय नगर, इंदौर: 452010)।',
      };
    }
    if (lang === 'hinglish') {
      return {
        valid: false,
        isIndore: false,
        headline: 'Sahi 6-digit Indian pincode enter karein',
        detail: 'Indian pincode 1–8 se start hone wale 6 digits ka hota hai (jaise Vijay Nagar, Indore: 452010).',
      };
    }
    return {
      valid: false,
      isIndore: false,
      headline: 'Enter a valid 6-digit Indian pincode',
      detail:
        'Indian postal codes contain 6 digits starting with 1–8 (e.g., 452010 for Vijay Nagar, Indore).',
    };
  }

  if (cleaned.startsWith('452')) {
    if (lang === 'hi') {
      return {
        valid: true,
        isIndore: true,
        headline: 'इंदौर लोकल डिलीवरी: बड़े जीवित गमलों सहित सेम-डे / नेक्स्ट-डे उपलब्ध',
        detail:
          'विजय नगर, इंदौर से माली इंडिया की सीधी सुरक्षित हैंड-डिलीवरी द्वारा भेजा जाता है।',
      };
    }
    if (lang === 'hinglish') {
      return {
        valid: true,
        isIndore: true,
        headline: 'Indore Local Delivery: Bade live gamle aur glass bowl Same-Day / Next-Day milenge',
        detail:
          'Vijay Nagar, Indore se Mali India ki direct safe hand-delivery se bheja jaata hai — bina courier jhatke ke.',
      };
    }
    return {
      valid: true,
      isIndore: true,
      headline: 'Indore Local Delivery: Same-Day / Next-Day available including large live pots',
      detail:
        'Fulfilled directly via Mali India courier from Vijay Nagar, Indore with safe hand-delivery.',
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

  if (lang === 'hinglish') {
    return {
      valid: true,
      isIndore: false,
      headline: indoreOnlyProduct
        ? 'Glass Bowl aur Bade 8" Gamle sirf Indore (452xxx) me deliver hote hain'
        : 'Pan-India Delivery 3–5 business days me (Coco-Plug Paudhe, Asli Khaad & Beej)',
      detail: indoreOnlyProduct
        ? 'Ye delicate glass bowl ya bhari 8" gamla sirf Indore (452xxx) ke liye hai. Hardy Coco-Plug plants (Tulsi, Meethi Neem, Mogra), Asli Organic Khaad & Desi Beej aapke pincode par aaram se deliver hote hain!'
        : 'Indore se ventilated coco-plug sleeves aur moisture-sealed kraft pouches me safe dispatch hota hai.',
    };
  }

  return {
    valid: true,
    isIndore: false,
    headline: indoreOnlyProduct
      ? 'Glass Bowls & Heavy 8" Pots Deliver Exclusively in Indore (452xxx)'
      : 'Pan-India Delivery in 3–5 business days (Coco-Plug Plants, Compost & Seeds)',
    detail: indoreOnlyProduct
      ? 'This fragile glass arrangement or heavy 8" pot is restricted to Indore local dispatch (452xxx). Hardy Coco-Plug plants (Holy Basil, Curry Leaf, Jasmine), pure organic compost & heirloom seeds deliver across India!'
      : 'Dispatched safely from Indore in breathable moisture-balanced coco-plug sleeves and kraft pouches.',
  };
}
