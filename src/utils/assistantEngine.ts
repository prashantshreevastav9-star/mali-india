import { CLINIC_DIAGNOSES } from '../data/clinic';
import { PRODUCTS } from '../data/products';
import { localizeProduct } from '../i18n/catalogHi';
import type { Language } from '../i18n/LanguageContext';
import type { AppRoute, Product } from '../types';
import { calculateShippingQuote, FREE_SHIPPING_THRESHOLD } from './shipping';

export interface AssistantActionButton {
  label: string;
  kind: 'navigate' | 'book-clinic' | 'whatsapp';
  route?: AppRoute;
  clinicIssue?: string;
  whatsappText?: string;
}

export interface AssistantReply {
  text: string;
  tips?: string[];
  products?: Product[];
  actions?: AssistantActionButton[];
}

const SYNONYM_EXPANSIONS: Array<[RegExp, string]> = [
  [/\b(khaad|khad|manure|fertilizer|compost|urvarak)\b/gi, 'vermicompost neem khali sarso khali organic khaad'],
  [/\b(kit|combo|pack|revival)\b/gi, 'combo pack revival kit'],
  [/\b(tulsi|basil)\b/gi, 'tulsi'],
  [/\b(paan|pan|betel|banarasi)\b/gi, 'banarasi paan bel'],
  [/\b(gulab|rose)\b/gi, 'rose gulab'],
  [/\b(gudhal|hibiscus|jaswand)\b/gi, 'hibiscus gudhal'],
  [/\b(mogra|jasmine)\b/gi, 'mogra jasmine'],
  [/\b(kadi|curry)\b/gi, 'curry leaf kadi patta'],
  [/\b(bamboo|lucky)\b/gi, 'lucky bamboo'],
  [/\b(jade|kuber)\b/gi, 'jade kuber'],
  [/\b(neem|oil|spray)\b/gi, 'neem'],
  [/\b(chiti|ant|ants|keede|kide)\b/gi, 'chiti pest ant shield'],
  [/\b(paudha|paudhe|plant|plants)\b/gi, 'plant'],
];

const SYMPTOM_PATTERNS: Array<{
  regex: RegExp;
  diagnosisKey: string;
  extraProductId?: string;
}> = [
  {
    regex: /(mealy|aphid|whitefly|white\s*bug|\bkeed[ae]\b|\bkid[ae]\b|fungus|mildew|\bchiti\b|\bants?\b|sticky|\bsafed\b)/i,
    diagnosisKey: 'pests-fungus',
    extraProductId: 'combo-pest-ant-shield',
  },
  {
    regex: /(\byellow|\bpeel[aei]|\bpil[aei]|leaf\s*drop|\bjhad|\bsukh|dying|\bmar\s*rah|marna|root\s*rot)/i,
    diagnosisKey: 'yellowing',
    extraProductId: 'combo-money-plant-indoor',
  },
  {
    regex: /(no\s*flower|phool\s*nahi|\bkali\b|\bbuds?\b|\bfruit|\bfal\b|\bnimbu\b|\bbloom|\bfruiting)/i,
    diagnosisKey: 'no-flowers',
    extraProductId: 'combo-gulab-gudhal-bloom',
  },
  {
    regex: /(\bindoor\b|\bwinter\b|\bthand|\bsardi|\bbamboo\b|brown\s*tip|droop|kam\s*dhoop|bedroom|living\s*room)/i,
    diagnosisKey: 'winter-indoor',
    extraProductId: 'combo-money-plant-indoor',
  },
];

function findProductById(id?: string): Product | undefined {
  return id ? PRODUCTS.find((p) => p.id === id) : undefined;
}

function scoreAndSearchProducts(query: string, lang: Language): Product[] {
  let expanded = query.toLowerCase();
  for (const [pattern, extra] of SYNONYM_EXPANSIONS) {
    if (pattern.test(expanded)) {
      expanded += ` ${extra}`;
    }
  }

  const tokens = Array.from(
    new Set(
      expanded
        .replace(/[^\p{L}\p{N}\s₹]/gu, ' ')
        .split(/\s+/)
        .filter((w) => w.length >= 2 && !['kya', 'hai', 'ka', 'ki', 'ke', 'se', 'me', 'the', 'and', 'for', 'price', 'rate', 'chahiye', 'milega', 'batao', 'please'].includes(w))
    )
  );

  if (tokens.length === 0) return [];

  const scored: Array<{ product: Product; score: number }> = [];
  for (const product of PRODUCTS) {
    const loc = localizeProduct(product, lang);
    const titleHay = `${product.name} ${product.shortName} ${product.hindiName ?? ''} ${loc.displayName} ${loc.secondaryName ?? ''}`.toLowerCase();
    const metaHay = `${product.category} ${loc.categoryLabel} ${product.plantCategory ?? ''} ${product.tagline} ${loc.tagline}`.toLowerCase();

    let score = 0;
    for (const tok of tokens) {
      if (titleHay.includes(tok)) score += 6;
      else if (metaHay.includes(tok)) score += 2;
    }
    if (score > 0 && product.category === 'Combo Packs') score += 1;
    if (score > 0) scored.push({ product, score });
  }

  return scored
    .sort((a, b) => b.score - a.score || a.product.price - b.product.price)
    .slice(0, 3)
    .map((entry) => entry.product);
}

function buildClinicLabel(lang: Language): string {
  if (lang === 'hi') return '₹99 लाइव वीडियो जांच बुक करें';
  if (lang === 'hinglish') return '₹99 Video Plant Clinic Book Karein';
  return 'Book ₹99 Video Checkup';
}

function buildWhatsappButton(lang: Language, query: string): AssistantActionButton {
  return {
    label:
      lang === 'hi'
        ? 'WhatsApp (+91 76102 32411) पर पूछें'
        : lang === 'hinglish'
          ? 'WhatsApp Par Seedhe Poochein'
          : 'Ask on WhatsApp',
    kind: 'whatsapp',
    whatsappText: `Namaste Mali India 🌿\nMujhe is baare me madad chahiye: "${query}"`,
  };
}

/**
 * Generates instant, ₹0-cost, verified responses grounded directly in Mali India's live catalog,
 * organic plant clinic remedies, and Pan-India shipping calculator.
 */
export function generateAssistantReply(
  rawQuery: string,
  lang: Language,
  cartSubtotal = 0
): AssistantReply {
  const query = rawQuery.trim();
  const q = query.toLowerCase();

  // 1. Greeting
  if (/^(hi|hello|hey|namaste|namaskar|hlo|hlw|ram\s*ram|good\s*(morning|evening))[\s!.]*$/i.test(q)) {
    return {
      text:
        lang === 'hi'
          ? 'नमस्ते! मैं माली इंडिया का प्लांट व ऑर्डर सहायक हूँ। मुझसे पौधों की बीमारी, शुद्ध खाद (₹149 से), पिनकोड डिलीवरी, या ऑर्डर ट्रैकिंग के बारे में कुछ भी पूछें।'
          : lang === 'hinglish'
            ? 'Namaste! Main Mali India ka 24×7 Plant & Order Helper hu. Aap paudhe ki bimari, shuddh khaad (₹149 se), ₹699 combo kit, pincode delivery ya ₹99 Video Clinic ke baare me puch sakte hain.'
            : 'Namaste! Welcome to Mali India. Ask me about dying plants, pure zero-filler khaad (from ₹149), ₹699 combo kits, pincode delivery, or our ₹99 Live Video Clinic.',
      products: [
        findProductById('combo-money-plant-indoor'),
        findProductById('vermicompost-neem-blend'),
        findProductById('banarasi-paan-bel'),
      ].filter((p): p is Product => Boolean(p)),
    };
  }

  // 2. Order Tracking / UTR / Payment Help
  if (/(track|status|utr|mi-\d|order\s*(kaha|kab|check)|payment\s*(verify|check|status))/i.test(q)) {
    return {
      text:
        lang === 'hi'
          ? 'आप अपना Order ID (जैसे MI-ORD-...) और मोबाइल नंबर डालकर तुरंत लाइव स्टेटस देख सकते हैं। पेमेंट कन्फर्म होते ही आपका ऑर्डर 24–48 कार्य-घंटों में डिस्पैच हो जाता है।'
          : lang === 'hinglish'
            ? 'Aap apna Order ID (jaise MI-ORD-...) aur phone number daalkar 1 click me live status check kar sakte hain. UPI UTR submit hone ke baad dispatch 24–48 hrs me hota hai.'
            : 'You can track your order anytime using your Order ID (e.g. MI-ORD-...) and mobile number. Dispatch happens within 24–48 business hours after payment confirmation.',
      actions: [
        {
          label: lang === 'hi' ? 'ऑर्डर ट्रैक पेज खोलें' : lang === 'hinglish' ? 'Order Tracker Kholein' : 'Open Order Tracker',
          kind: 'navigate',
          route: '/track',
        },
        buildWhatsappButton(lang, query),
      ],
    };
  }

  // 3. Pincode / Delivery / Shipping / Indore COD
  const pinMatch = query.match(/\b([1-8]\d{5})\b/);
  if (
    pinMatch ||
    /(\bdeliver|\bshipping|\bpincode|\bpin\s*code|\bcod\b|cash\s*on|kitne\s*din|free\s*ship|charge|indore\s*(delivery|cod))/i.test(q)
  ) {
    const sample = findProductById('vermicompost-neem-blend');
    const quote = calculateShippingQuote({
      items: sample ? [{ product: sample, quantity: 1 }] : [],
      subtotal: cartSubtotal > 0 ? cartSubtotal : 149,
      location: {
        pincode: pinMatch?.[1],
        city: pinMatch ? undefined : query,
      },
      lang,
    });

    const place = quote.detectedPlace || (lang === 'hi' ? 'आपके शहर' : 'your city');
    const freeNote =
      lang === 'hi'
        ? `₹${FREE_SHIPPING_THRESHOLD}+ ऑर्डर पर पूरे भारत में डिलीवरी बिल्कुल मुफ़्त (₹0) है। इंदौर (452xxx) में Same-Day / Next-Day और COD उपलब्ध है।`
        : lang === 'hinglish'
          ? `₹${FREE_SHIPPING_THRESHOLD}+ ke order par poore India me delivery ₹0 FREE hai. Indore (452xxx) me Same-Day / Next-Day delivery aur COD milta hai.`
          : `Orders ₹${FREE_SHIPPING_THRESHOLD}+ qualify for FREE All-India delivery. Indore (452xxx) gets Same-Day / Next-Day delivery & Cash on Delivery.`;

    const kit = findProductById('combo-money-plant-indoor');
    return {
      text: quote.locationKnown
        ? lang === 'hi'
          ? `${place} के लिए अनुमानित डिलीवरी समय: ${quote.etaLabel} (स्टैंडर्ड 1 किग्रा पार्सल शुल्क ₹${quote.baseShippingFee})। ${freeNote}`
          : lang === 'hinglish'
            ? `${place} ke liye delivery time: ${quote.etaLabel} (1 kg base rate ₹${quote.baseShippingFee}). ${freeNote}`
            : `Delivery estimate for ${place}: ${quote.etaLabel} (1 kg parcel base ₹${quote.baseShippingFee}). ${freeNote}`
        : `${freeNote}`,
      products: kit ? [kit] : undefined,
      actions: [
        {
          label: lang === 'hi' ? '₹699+ फ्री शिपिंग किट देखें' : 'Shop ₹699+ Free Shipping Kits',
          kind: 'navigate',
          route: '/shop',
        },
        ...(quote.isIndore
          ? [
              {
                label: lang === 'hi' ? 'इंदौर होम माली सेवा' : 'Indore Home Mali Care',
                kind: 'navigate' as const,
                route: '/indore-care' as const,
              },
            ]
          : []),
      ],
    };
  }

  // 4. Purity Test / Nakli Khaad / Reviews / Brand Trust
  if (/(pure|purity|test|glass|paani|kaala|nakli|asli|urea|sludge|dye|review|trust)/i.test(q)) {
    const vermi = findProductById('vermicompost-neem-blend');
    const kit = findProductById('combo-money-plant-indoor');
    return {
      text:
        lang === 'hi'
          ? '1-ग्लास प्योरिटी टेस्ट: एक ग्लास साफ़ पानी में 1 चम्मच खाद डालें—नकली/रंगी खाद में पानी तुरंत काला हो जाता है, जबकि माली इंडिया का शुद्ध वर्मीकम्पोस्ट बिना रंग छोड़े नीचे बैठता है। हमारे Google प्रोफ़ाइल की रेटिंग 5.0★ है।'
          : lang === 'hinglish'
            ? '1-Glass Purity Test: Saaf paani me 1 chammach khaad daalein — sasti khaad me charcoal dye paani kaala kar deti hai, jabki Mali India ka Shuddh Vermicompost paani saaf rakhkar neeche settle hota hai! Google par verified 5.0★ rating hai.'
            : '1-Glass Purity Test: Stir 1 spoon of compost in clear water. Cheap dyed compost turns water ink-black; Mali India pure sieved vermicompost settles cleanly leaving clear water. Rated 5.0★ on Google.',
      products: [vermi, kit].filter((p): p is Product => Boolean(p)),
    };
  }

  // 5. ₹99 Live Video Clinic / Indore Home Mali
  if (/(clinic|video\s*(call|check)|doctor|99|consult|indore\s*(mali|care|gardener)|home\s*mali|15[\s-]*day)/i.test(q)) {
    const isIndoreMali = /(mali|gardener|home\s*care|indore\s*care|monthly|15[\s-]*day)/i.test(q);
    const indoreText =
      lang === 'hi'
        ? 'इंदौर होम माली सेवा: हमारे प्रशिक्षित माली महीने में 2 बार (हर 15 दिन में) आपके घर आकर प्रूनिंग, जैविक खाद, गमला सेटअप व कीट सुरक्षा करते हैं। पैन-इंडिया पौधों के इलाज के लिए ₹99 लाइव वीडियो जांच उपलब्ध है।'
        : lang === 'hinglish'
          ? 'Indore Home Mali Service: Trained gardeners mahine me 2 baar (har 15 din me) aapke ghar aakar cutting, repotting, khaad aur pest care karte hain. Poore India ke liye ₹99 1-on-1 Video Plant Clinic bhi hai.'
          : 'Indore Home Mali Care: Trained gardeners visit your Indore home every 15 days for pruning, repotting & organic feeding. Outside Indore, book our 15-min ₹99 Live Video Plant Clinic.';
    const clinicText =
      lang === 'hi'
        ? '₹99 लाइव वीडियो प्लांट क्लिनिक: 15-मिनट की 1-ऑन-1 वीडियो कॉल पर आपके पौधे, मिट्टी और कीड़ों की लाइव जांच व ऑर्गेनिक इलाज।'
        : lang === 'hinglish'
          ? '₹99 Live Video Plant Clinic: 15-minute 1-on-1 video call par paudhe, mitti aur keedon ki live diagnosis + organic ilaj!'
          : '₹99 Live Video Plant Clinic: 15-minute 1-on-1 video diagnosis of your plants, soil, pests & custom organic recovery plan.';

    return {
      text: isIndoreMali ? indoreText : clinicText,
      actions: [
        isIndoreMali
          ? {
              label: lang === 'hi' ? 'इंदौर माली प्लान देखें' : 'Explore Indore Mali Care',
              kind: 'navigate',
              route: '/indore-care',
            }
          : {
              label: buildClinicLabel(lang),
              kind: 'book-clinic',
              clinicIssue: query,
            },
        buildWhatsappButton(lang, query),
      ],
    };
  }

  // 6. Plant Symptoms & Diagnosis (reusing CLINIC_DIAGNOSES)
  for (const sym of SYMPTOM_PATTERNS) {
    if (sym.regex.test(q)) {
      const diag = CLINIC_DIAGNOSES.find((d) => d.key === sym.diagnosisKey);
      if (diag) {
        const rec1 = findProductById(diag.recommendedProductId);
        const rec2 = findProductById(sym.extraProductId);
        const products = [rec1, rec2].filter(
          (p, i, arr): p is Product => Boolean(p) && arr.findIndex((x) => x?.id === p?.id) === i
        );
        return {
          text:
            lang === 'hi'
              ? `${diag.label}: ${diag.rootCause}`
              : `${diag.label}: ${diag.rootCause}`,
          tips: [diag.homeAction, diag.warningNote],
          products,
          actions: [
            {
              label: buildClinicLabel(lang),
              kind: 'book-clinic',
              clinicIssue: diag.bookingPreFill,
            },
            buildWhatsappButton(lang, query),
          ],
        };
      }
    }
  }

  // 7. Smart Catalog Search (All 190 Products)
  const matchedProducts = scoreAndSearchProducts(query, lang);
  if (matchedProducts.length > 0) {
    return {
      text:
        lang === 'hi'
          ? `आपके सवाल से जुड़े माली इंडिया के बेस्ट विकल्प (नीचे से सीधे बैग में जोड़ें):`
          : lang === 'hinglish'
            ? `Aapke sawaal ke hisab se Mali India ke top options yeh rahe — seedhe Add button se bag me add kar sakte hain:`
            : `Here are the top Mali India picks matching "${query}" — add straight to your bag:`,
      products: matchedProducts,
      actions: [
        {
          label: lang === 'hi' ? 'सभी पौधे व खाद देखें' : 'Browse Full Store',
          kind: 'navigate',
          route: matchedProducts[0].isLivePlant ? '/plants' : '/shop',
        },
      ],
    };
  }

  // 8. Helpful Fallback with WhatsApp Handoff
  return {
    text:
      lang === 'hi'
        ? 'मैं पौधों की समस्या (जैसे पीले पत्ते, कीड़े, फूल न आना), शुद्ध खाद, ₹699 किट, पिनकोड डिलीवरी या ₹99 वीडियो क्लिनिक में तुरंत मदद कर सकता हूँ। चाहें तो नीचे से सीधे WhatsApp पर फोटो भेज दें।'
        : lang === 'hinglish'
          ? 'Main paudhon ki bimari (peela patta, keede, phool na aana), pure khaad, ₹699 kit, pincode delivery ya ₹99 Video Clinic me turant madad kar sakta hu. Photo dikhani ho to seedhe WhatsApp par bhej dein!'
          : 'I can help with plant diseases (yellowing, pests, no flowers), pure khaad, ₹699 kits, pincode delivery, or booking a ₹99 Live Video Checkup. For photo diagnosis, message us directly on WhatsApp!',
    actions: [
      {
        label: buildClinicLabel(lang),
        kind: 'book-clinic',
        clinicIssue: query,
      },
      buildWhatsappButton(lang, query),
    ],
  };
}
