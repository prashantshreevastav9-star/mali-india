import type { AppRoute, Product } from '../types';
import { APOTHECARY_INPUTS, COMBO_PACKS } from './products';
import { INDIAN_PLANTS } from './indianPlants';
import { PRODUCT_PHOTO_URLS } from './plantPhotos';
import { CLINIC_DIAGNOSES } from './clinic';
import { CARE_GUIDES } from './guides';
import { FAQ_ITEMS, INDORE_SERVICE_AREAS } from './community';
import { BUSINESS_INFO, LEGAL_DOCUMENTS } from './legal';
import {
  computeZoneWeightFee,
  estimateProductWeightGrams,
  FREE_SHIPPING_THRESHOLD,
} from '../utils/shipping';

const VIJAY_NAGAR_INDORE_GEO = {
  '@type': 'GeoCoordinates',
  latitude: 22.750741,
  longitude: 75.89564,
};

const GMB_PLACE_MAPS_URL =
  'https://www.google.com/maps/place/?q=place_id:ChIJ5aRUpVA14I4RlZ4YNBNQub0';

export const SITE_ORIGIN = 'https://maliindia.com';

export const APP_ROUTES_LIST: AppRoute[] = [
  '/',
  '/plants',
  '/shop',
  '/clinic',
  '/consult',
  '/indore-care',
  '/guides',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/refund-shipping',
  '/track',
  '/admin',
];

export const VALID_APP_ROUTES = new Set<AppRoute>(APP_ROUTES_LIST);

export function normalizeAppRoute(rawPath: string): AppRoute {
  const cleaned = rawPath.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  const withSlash = (cleaned.startsWith('/') ? cleaned : `/${cleaned}`) as AppRoute;
  return VALID_APP_ROUTES.has(withSlash) ? withSlash : '/';
}

export interface RouteSeoMeta {
  title: string;
  ogTitle?: string;
  description: string;
  ogDescription?: string;
  keywords: string;
  h1: string;
  ssrIntro: string;
  noIndex?: boolean;
  breadcrumbName: string;
}

export const ROUTE_SEO_META: Record<AppRoute, RouteSeoMeta> = {
  '/': {
    title:
      'Mali India — Online Plant Nursery India, Pure Organic Khaad & ₹99 Plant Clinic (@mali_india777)',
    ogTitle: 'Mali India — Shuddh Organic Khaad & 175+ Live Plants',
    description:
      'Official Mali India (maliindia.com) plant store & Indore nursery (@mali_india777): Buy 175+ live Indian plants (Tulsi, Money Plant, Gulab, Gudhal, Mogra, Lucky Bamboo), 100% pure zero-filler Organic Khaad (Vermicompost, Neem Khali, Sarso Khali, Bone Meal, Neem Oil), Combo Kits & ₹99 live video plant consultation across India.',
    ogDescription:
      'Zero-filler Vermicompost ₹149, Neem Oil, 175+ live plants & ₹99 Plant Clinic. Free Pan-India delivery ₹699+.',
    keywords:
      'Mali India, maliindia, @mali_india777, organic khaad, vermicompost online, neem khali, sarso khali, cold pressed neem oil, online plant nursery India, buy live plants online India, Indore plant nursery, paudhe online, money plant fertilizer, plant clinic India',
    h1: 'Mali India — Pure Organic Khaad, 175+ Live Indian Plants & Plant Care Consultancy',
    ssrIntro:
      'Welcome to Mali India (maliindia.com), home of Priya and Mali Bhaiya (@mali_india777, 73K+ gardening community). Order 100% zero-filler organic khaad, value combo packs, cold-pressed neem oil, 175+ climate-hardy live Indian home plants, and ₹99 1-on-1 video plant clinic consultations delivered Pan-India from Vijay Nagar, Indore.',
    breadcrumbName: 'Home',
  },
  '/shop': {
    title:
      'Buy Pure Organic Khaad, Vermicompost, Neem Khali & Combo Kits — Mali India Store',
    ogTitle: 'Buy Pure Organic Khaad & Combo Kits — Mali India Store',
    description:
      'Shop 100% pure zero-filler Organic Khaad & value Combo Packs at Mali India: Money Plant & Indoor Kit (₹699), Heavy Flowering Rose/Hibiscus Kit (₹749), Ant & Mealybug Shield (₹499), Terrace 8kg Potting Mix (₹849), Vermicompost ₹149, Neem Oil ₹249, Neem Khali ₹149, Sarso Khali ₹249 & Coco Peat. Free Pan-India delivery ₹699+.',
    ogDescription:
      '100% pure Vermicompost ₹149, Sarso Khali ₹249, Neem Oil ₹249 & Value Combos from ₹499. Free Pan-India delivery ₹699+.',
    keywords:
      'organic khaad online India, Mali India khaad, pure vermicompost 1kg, neem khali fertilizer, sarso khali mustard cake, steamed bone meal, cold pressed neem oil 250ml, epsom salt for plants, coco peat block 5kg, chiti powder for plants, garden combo packs India',
    h1: 'Mali India Organic Khaad, Vermicompost, Neem Oil & Value Combo Kits',
    ssrIntro:
      '100% pure small-batch organic khaad and combo kits without charcoal dust, urea, or municipal waste fillers. Free Pan-India courier above ₹699 and Same-Day van dispatch in Indore (452xxx).',
    breadcrumbName: 'Organic Khaad & Combos Store',
  },
  '/plants': {
    title:
      'Buy 175+ Live Indian Plants Online — Tulsi, Money Plant, Gulab, Mogra & Vastu | Mali India',
    ogTitle: '175+ Live Indian Plants Delivered Safe — Mali India',
    description:
      'Explore 175+ nursery-acclimatized live Indian plants at Mali India: Sacred Rama & Krishna Tulsi, Shami, Aparajita, Lucky Bamboo Bowl, Brahma Kamal, Laxmi Kamal, Curry Leaf (Kadi Patta), Desi Pink Rose, Hibiscus (Gudhal), Motia Mogra & air-purifying indoor plants with safe Pan-India coco-plug shipping.',
    ogDescription:
      'Order Sacred Tulsi, Lucky Bamboo Bowls, Money Plant, Gulab, Gudhal & Aparajita in safe coco-plug packs across India.',
    keywords:
      'buy live plants online India, online plant nursery India, Mali India plants, tulsi plant online, money plant indoor, lucky bamboo glass bowl, brahma kamal plant, laxmi kamal succulent, aprajita plant, curry leaf kadi patta, mogra plant, hibiscus rose nursery Indore',
    h1: '175+ Live Indian Home, Vastu, Flowering & Kitchen Garden Plants',
    ssrIntro:
      'Grown organically at Mali India Indore Nursery without harsh hormones and shipped across India in ventilated coco-peat plugs with ₹99 lifetime care support.',
    breadcrumbName: '175+ Live Plants',
  },
  '/clinic': {
    title:
      'Plant Clinic — Cure Yellow Leaves, Mealybugs, Fungus & Bud Drop Naturally | Mali India',
    ogTitle: 'Mali India Plant Clinic — Cure Yellow Leaves & Mealybugs',
    description:
      'Free symptom finder & ₹99 live video plant diagnosis from Mali India (@mali_india777): fix yellow Money Plant leaves, white mealybugs on Gudhal, ants in pots, overwatering root rot, and flower bud drop using organic home care routines.',
    ogDescription:
      'Free organic symptom finder & ₹99 1-on-1 live WhatsApp video plant diagnosis from Indore experts.',
    keywords:
      'plant clinic India, mealybug treatment organic, yellow leaves money plant cure, hibiscus bud drop solution, neem oil spray dosage, Mali India plant doctor, Indore gardener consultation',
    h1: 'Mali India Plant Clinic — Symptom Diagnosis & Natural Cure',
    ssrIntro:
      'Identify plant issues by symptom (yellow leaves, sticky white mealybugs, root rot, aphids, weak blooms) and apply exact organic treatments or book a ₹99 1-on-1 video checkup.',
    breadcrumbName: 'Plant Clinic',
  },
  '/consult': {
    title:
      '₹99 Live Video Plant Consultation — Book 1-on-1 Mali Expert Session | Mali India',
    ogTitle: 'Book ₹99 Live Video Plant Consultation — Mali India',
    description:
      'Book an affordable ₹99 1-on-1 live WhatsApp Video / Phone Plant Consultation anywhere in India with Mali India Indore experts. Get exact sunlight, watering, soil mix & organic fertilizer schedules.',
    ogDescription:
      'Show your plant live on video for ₹99 & get an exact Hindi/Hinglish soil, sunlight & organic khaad plan.',
    keywords:
      'plant consultation India, online gardener advice 99, Mali India booking, balcony garden setup consultation, houseplant care expert India',
    h1: 'Book ₹99 1-on-1 Live Plant Consultation Across India',
    ssrIntro:
      'Show your dying plant, balcony pots, or terrace garden live on video for ₹99 and get a tailored organic revival plan in Hindi, Hinglish, or English.',
    breadcrumbName: '₹99 Consultation',
  },
  '/indore-care': {
    title:
      'Mali Service in Indore (452xxx) — Balcony Setup & Home Gardener Visit | Mali India',
    ogTitle: 'Home Mali Service in Indore (452xxx) — Mali India',
    description:
      'Book trusted home gardener visits & balcony/terrace garden setup across Vijay Nagar, Palasia, Saket, Bicholi Mardana & Bypass Indore (452xxx) with Mali India.',
    ogDescription:
      'Book trusted Indore home gardener visits, soil repotting & balcony makeover across Vijay Nagar, Palasia & 452xxx.',
    keywords:
      'mali in Indore, home gardener service Indore, Vijay Nagar plant nursery Indore, balcony makeover Indore, terrace kitchen garden Indore 452010',
    h1: 'Indore Home Mali Visit, Repotting & Balcony Setup (452xxx)',
    ssrIntro:
      'On-site soil repotting, heavy terracotta planter delivery, kitchen terrace setup, and seasonal organic feeding across Indore 452xxx.',
    breadcrumbName: 'Indore Home Care',
  },
  '/guides': {
    title:
      'Hindi & Hinglish Gardening Care Guides — Sarso Khali, Neem Oil, Coco Peat | Mali India',
    ogTitle: 'Hindi Gardening Guides — Sarso Khali, Neem Oil & Coco Peat',
    description:
      'Step-by-step Indian gardening care guides by Mali India: how to make Sarso Khali liquid tea, cold-pressed Neem Oil + Reetha mealybug spray, hydrating 5 kg Coco Peat block & seasonal pruning calendars.',
    ogDescription:
      'Step-by-step Hindi & Hinglish guides for Sarso Khali liquid tea, Neem Oil spray & flowering boosters.',
    keywords:
      'sarso khali fertilizer how to use, neem oil spray recipe plants, coco peat how to hydrate, gardening guides Hindi Hinglish, Mali India YouTube Instagram tips',
    h1: 'Mali India Seasonal Plant Care & Organic Khaad Guides',
    ssrIntro:
      'Clear Hindi, Hinglish, and English tutorials covering summer loo protection, monsoon fungus control, and flowering fertilizer schedules.',
    breadcrumbName: 'Care Guides',
  },
  '/about': {
    title: 'About Mali India (@mali_india777 Indore) — Brand Story, Promise & Team',
    description:
      'Meet Mali India (@mali_india777) in Vijay Nagar, Indore: India’s pure organic khaad brand & live plant clinic founded by Prashant Shrivastava with Priya & Mali Bhaiya serving 73,000+ home gardeners.',
    keywords:
      'about Mali India, Mali India Indore address, @mali_india777 owner, Prashant Shrivastava Mali India, pure organic gardening brand India',
    h1: 'About Mali India — Pure Gardening Consultancy & Organic Brand (Indore)',
    ssrIntro:
      'Started from real terrace gardening challenges in Indore to help Indian plant parents skip fake charcoal-filled compost and buy honest, result-driven organic care.',
    breadcrumbName: 'About Mali India',
  },
  '/contact': {
    title: 'Contact Mali India — WhatsApp, Phone, Email & Vijay Nagar Indore Desk',
    description:
      'Reach Mali India Customer Desk at contact@maliindia.com, WhatsApp +91 76102 32411, or visit Vijay Nagar, Indore 452010 for plant orders, bulk khaad & consultations.',
    keywords: 'Mali India contact number, Mali India email, Mali India Indore nursery phone',
    h1: 'Contact Mali India Customer Care & Nursery Desk',
    ssrIntro:
      'Direct WhatsApp support (+91 76102 32411), email (contact@maliindia.com), and Indore 452010 dispatch desk.',
    breadcrumbName: 'Contact',
  },
  '/privacy': {
    title: 'Privacy Policy — Mali India (maliindia.com)',
    description: 'Privacy and data protection policy for Mali India online nursery and store.',
    keywords: 'Mali India privacy policy',
    h1: 'Privacy Policy — Mali India',
    ssrIntro: 'How Mali India handles order delivery details and consultation bookings securely.',
    breadcrumbName: 'Privacy Policy',
  },
  '/terms': {
    title: 'Terms & Conditions — Mali India (maliindia.com)',
    description: 'Terms of service for live plant orders, organic compost, and plant clinic sessions.',
    keywords: 'Mali India terms of service',
    h1: 'Terms & Conditions — Mali India',
    ssrIntro: 'Service terms for Mali India online plant & organic khaad orders.',
    breadcrumbName: 'Terms',
  },
  '/refund-shipping': {
    title: 'Shipping & Final-Sale No-Return Policy — Pan-India Live Plants & Khaad | Mali India',
    description:
      'All-India courier rates starting ₹39, FREE Pan-India shipping above ₹699, 1–2 day dispatch, and clear final-sale no-return/no-exchange policy for live plants & organic khaad.',
    keywords: 'Mali India shipping policy, free shipping organic khaad, Mali India no return policy',
    h1: 'Pan-India Shipping & Final-Sale (No-Return) Policy',
    ssrIntro:
      'Fast dispatch within 1–2 business days across India, FREE shipping on orders ₹699+, and clear final-sale rules for perishable plants & organic inputs.',
    breadcrumbName: 'Shipping & Returns',
  },
  '/track': {
    title: 'Track Your Order Live — Mali India',
    description: 'Check real-time dispatch & courier status for your Mali India order.',
    keywords: 'Mali India order tracking',
    h1: 'Track Your Mali India Order Live',
    ssrIntro: 'Enter your Order Reference ID and registered phone number to check live shipping status.',
    noIndex: true,
    breadcrumbName: 'Track Order',
  },
  '/admin': {
    title: 'Admin Console — Mali India',
    description: 'Mali India owner dashboard.',
    keywords: 'Mali India admin',
    h1: 'Mali India Admin Console',
    ssrIntro: 'Internal store management.',
    noIndex: true,
    breadcrumbName: 'Admin',
  },
};

function absoluteAssetUrl(pathOrUrl: string | undefined, origin: string): string {
  if (!pathOrUrl) return `${origin}/images/combo-gulab-gudhal-bloom.jpg`;
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) return pathOrUrl;
  const normalized = pathOrUrl.replace(/^\.\//, '/');
  return `${origin}${normalized.startsWith('/') ? normalized : `/${normalized}`}`;
}

function getMerchantCatalog(): Product[] {
  return [...COMBO_PACKS, ...APOTHECARY_INPUTS].filter((item) => !item.indoreOnly);
}

function buildProductRichDescription(item: Product): string {
  const ingredientsText = item.ingredients.length
    ? ` Ingredients / Pack Contents: ${item.ingredients.join('; ')}.`
    : '';
  const combined = `${item.description} Pack Size: ${item.unit}.${ingredientsText} Dispatched fresh from Mali India Indore with Pan-India delivery (Free above ₹${FREE_SHIPPING_THRESHOLD}).`;
  return combined.length > 4800 ? `${combined.slice(0, 4797)}...` : combined;
}

function buildProductSchemaNode(item: Product, origin: string): Record<string, unknown> {
  const weightGrams = estimateProductWeightGrams(item);
  const weightKg = Number((weightGrams / 1000).toFixed(2));
  const shippingFee =
    item.price >= FREE_SHIPPING_THRESHOLD
      ? 0
      : computeZoneWeightFee('west-central', weightGrams).fee;
  const itemUrl = `${origin}/shop?item=${encodeURIComponent(item.id)}`;

  return {
    '@type': 'Product',
    name: item.name,
    url: itemUrl,
    description: buildProductRichDescription(item),
    image: [absoluteAssetUrl(PRODUCT_PHOTO_URLS[item.id], origin)],
    sku: item.id,
    mpn: item.id,
    category: item.category,
    weight: {
      '@type': 'QuantitativeValue',
      value: weightKg,
      unitCode: 'KGM',
    },
    brand: { '@type': 'Brand', name: 'Mali India' },
    offers: {
      '@type': 'Offer',
      url: itemUrl,
      priceCurrency: 'INR',
      price: String(item.price),
      priceValidUntil: '2027-12-31',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Organization',
        '@id': `${origin}/#organization`,
        name: 'Mali India',
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'IN',
        returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
        merchantReturnLink: `${origin}/refund-shipping`,
      },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: String(shippingFee),
          currency: 'INR',
        },
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: 'IN',
        },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: {
            '@type': 'QuantitativeValue',
            minValue: 1,
            maxValue: 2,
            unitCode: 'DAY',
          },
          transitTime: {
            '@type': 'QuantitativeValue',
            minValue: 3,
            maxValue: 5,
            unitCode: 'DAY',
          },
        },
      },
    },
  };
}

function buildConsultationServiceNode(origin: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${origin}/consult#service`,
    name: 'Mali India ₹99 Live Video Plant Consultation',
    serviceType: 'Online Plant Care & Home Gardening Consultancy',
    provider: { '@id': `${origin}/#organization` },
    areaServed: { '@type': 'Country', name: 'India' },
    availableLanguage: ['Hindi', 'English', 'Hinglish'],
    description:
      '15-minute 1-on-1 live WhatsApp video or phone plant checkup anywhere in India for ₹99. Get exact diagnosis for yellow leaves, mealybugs, bud drop, root rot, sunlight placement, and organic khaad schedules.',
    offers: {
      '@type': 'Offer',
      url: `${origin}/consult`,
      priceCurrency: 'INR',
      price: '99',
      availability: 'https://schema.org/InStock',
    },
  };
}

function buildIndoreCareServiceNode(origin: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${origin}/indore-care#service`,
    name: 'Mali India Indore Home Gardener (Mali Visit) & Balcony Setup Service',
    serviceType: 'Home Gardening, Repotting & Balcony Landscaping Service',
    provider: { '@id': `${origin}/#organization` },
    areaServed: INDORE_SERVICE_AREAS.map((area) => ({
      '@type': 'Place',
      name: `${area}, Indore, Madhya Pradesh`,
    })),
    availableLanguage: ['Hindi', 'English', 'Hinglish'],
    description: `Trained home gardener (Mali) visits across ${INDORE_SERVICE_AREAS.join(', ')} (Indore 452xxx) starting at ₹199 for 15-day or monthly garden maintenance, repotting, pruning & terrace kitchen gardens.`,
    offers: {
      '@type': 'Offer',
      url: `${origin}/indore-care`,
      priceCurrency: 'INR',
      price: '199',
      availability: 'https://schema.org/InStock',
    },
  };
}

function buildRouteFaqs(route: AppRoute): { question: string; answer: string }[] {
  const clinicFaqs = CLINIC_DIAGNOSES.map((diag) => ({
    question: `Plant Clinic — ${diag.label} (${diag.sublabel}): What is the cause and organic cure?`,
    answer: `Root cause: ${diag.rootCause} Organic home action: ${diag.homeAction} Caution: ${diag.warningNote}`,
  }));

  const communityFaqs = FAQ_ITEMS.map((item) => ({
    question: item.question,
    answer: item.answer,
  }));

  if (route === '/clinic') {
    return [...clinicFaqs, ...communityFaqs.slice(0, 3)];
  }
  if (route === '/guides') {
    return [
      ...CARE_GUIDES.map((guide) => ({
        question: `How to follow ${guide.title}? (${guide.seasonTag})`,
        answer: `${guide.summary} Steps: ${guide.steps.map((s, i) => `${i + 1}. ${s.heading}: ${s.detail}`).join(' ')} Tip: ${guide.proTip}`,
      })),
      ...clinicFaqs.slice(0, 2),
    ];
  }
  if (route === '/consult' || route === '/indore-care' || route === '/refund-shipping') {
    return communityFaqs;
  }
  if (route === '/plants') {
    return [
      {
        question: 'Which popular live Indian plants does Mali India deliver across India and Indore?',
        answer:
          'Mali India grows 177+ nursery-acclimatized plants including Rama & Krishna Tulsi (₹80), Shami, Bel Patra, Aparajita, Parijat (Harsingar), Maghai & Banarasi Paan, Curry Leaf (Kadi Patta), Kashmiri Red Gulab, Panchmukhi Gudhal, Motia Mogra, Money Plant, Brahma Kamal, Laxmi Kamal, and 3-Tier Lucky Bamboo Bowls (Indore same-day delivery).',
      },
      ...communityFaqs.slice(0, 4),
    ];
  }
  // '/' and '/shop'
  return [
    ...communityFaqs,
    clinicFaqs[0],
    clinicFaqs[1],
    clinicFaqs[2],
  ];
}

export function buildStructuredJsonLd(
  route: AppRoute,
  origin = SITE_ORIGIN,
  focusedProductId?: string | null
): Record<string, unknown>[] {
  const organizationSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['GardenStore', 'OnlineStore'],
    '@id': `${origin}/#organization`,
    name: 'Mali India',
    alternateName: [
      'Mali India',
      'MaliIndia',
      'maliindia.com',
      'Mali India Store',
      'Mali India Indore',
      'Mali India Nursery',
      'Mali India Online Plant Nursery',
      'Mali India Organic Khaad',
      'Mali India Plant Clinic',
      'Mali India — Plant Care & Gardening Consultancy',
      'Mali India Online Plant Nursery & Organic Khaad Store',
      'Mali Bhaiya Indore',
      '@mali_india777',
      'माली इंडिया',
      'माली इंडिया इंदौर',
    ],
    disambiguatingDescription:
      'Mali India (maliindia.com, Instagram @mali_india777) is an Indian online plant nursery, organic khaad brand, and plant care clinic based in Vijay Nagar, Indore, Madhya Pradesh — distinct from the Republic of Mali or apparel brands.',
    founder: {
      '@type': 'Person',
      name: BUSINESS_INFO.grievanceOfficer,
    },
    description:
      'India’s trusted organic gardening store & plant nursery (@mali_india777) in Indore: 175+ live Indian plants, pure zero-filler Organic Khaad (Vermicompost, Neem Khali, Sarso Khali, Bone Meal, Cold-Pressed Neem Oil), combo kits, ₹99 live video plant consultations & Indore home gardener visits.',
    url: `${origin}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${origin}/images/mali-india-mark.png`,
      width: 483,
      height: 420,
    },
    image: [`${origin}/mali-india-logo-ref.jpg`, `${origin}/images/og-home.jpg`],
    telephone: '+917610232411',
    email: BUSINESS_INFO.email,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support and DPDP grievance officer',
      telephone: '+917610232411',
      email: BUSINESS_INFO.email,
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
    priceRange: '₹79 – ₹1,500',
    currenciesAccepted: 'INR',
    paymentAccepted: 'UPI, Cash on Delivery (Indore)',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Vijay Nagar',
      addressLocality: 'Indore',
      addressRegion: 'Madhya Pradesh',
      postalCode: '452010',
      addressCountry: 'IN',
    },
    geo: VIJAY_NAGAR_INDORE_GEO,
    hasMap: GMB_PLACE_MAPS_URL,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    areaServed: [
      { '@type': 'City', name: 'Indore' },
      { '@type': 'Country', name: 'India' },
    ],
    knowsAbout: [
      'Pure Zero-Filler Vermicompost & Organic Khaad in India',
      'Cold-Pressed Neem Oil, Neem Khali & Sarso Khali Fertilizer',
      '175+ Live Indian Home, Sacred Tulsi, Vastu & Balcony Plants',
      'Organic Treatment for Yellow Leaves, White Mealybugs & Bud Drop',
      '₹99 Live Video Plant Clinic Consultation Across India',
      'Indore Home Gardener (Mali) Visit & Balcony Makeover Service',
    ],
    hasMerchantReturnPolicy: {
      '@type': 'MerchantReturnPolicy',
      applicableCountry: 'IN',
      returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
      merchantReturnLink: `${origin}/refund-shipping`,
    },
    hasShippingService: [
      {
        '@type': 'ShippingService',
        name: 'Pan-India Courier & Indore Same-Day Dispatch (Free ₹699+)',
        description: `Standard Pan-India shipping starts at ₹39 based on zone & weight; FREE all-India delivery on orders ₹${FREE_SHIPPING_THRESHOLD} and above. Same-day van delivery in Indore (452xxx).`,
        fulfillmentType: 'FulfillmentTypeDelivery',
        shippingConditions: [
          {
            '@type': 'ShippingConditions',
            shippingOrigin: {
              '@type': 'DefinedRegion',
              addressCountry: 'IN',
              addressRegion: 'MP',
            },
            shippingDestination: {
              '@type': 'DefinedRegion',
              addressCountry: 'IN',
            },
          },
        ],
      },
    ],
    sameAs: [
      BUSINESS_INFO.instagramUrl,
      'https://wa.me/917610232411',
      'https://g.page/r/CZWeGDQTULm9EBM/review',
      GMB_PLACE_MAPS_URL,
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      ratingCount: '3',
      reviewCount: '2',
      bestRating: '5',
      worstRating: '1',
    },
    review: [
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'Sarabjeet Malhotra' },
        datePublished: '2026-12-13',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5', worstRating: '1' },
        reviewBody: 'Best plantation services, they care my garden every month. 👍',
      },
      {
        '@type': 'Review',
        author: { '@type': 'Person', name: 'Sumnima Mandloi' },
        datePublished: '2026-12-10',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5', worstRating: '1' },
        reviewBody: 'Providing good information and services.',
      },
    ],
  };

  const websiteSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    name: 'Mali India',
    alternateName: [
      'Mali India',
      'MaliIndia',
      'maliindia.com',
      'www.maliindia.com',
      'Mali India Store',
      'Mali India Indore',
      'Mali India Plants & Khaad',
      'Mali India Nursery',
      'माली इंडिया',
    ],
    url: `${origin}/`,
    inLanguage: ['en-IN', 'hi-IN'],
    publisher: { '@id': `${origin}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${origin}/plants?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  const graphs: Record<string, unknown>[] = [organizationSchema, websiteSchema];

  const meta = ROUTE_SEO_META[route];
  if (!meta.noIndex) {
    const pageUrl = `${origin}${route === '/' ? '/' : route}`;
    graphs.push({
      '@context': 'https://schema.org',
      '@type': route === '/about' ? 'AboutPage' : route === '/contact' ? 'ContactPage' : 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${origin}/#website` },
      about: { '@id': `${origin}/#organization` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', 'main p', 'main h2'],
      },
    });
  }

  if (route !== '/') {
    graphs.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Mali India Home', item: `${origin}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: meta.breadcrumbName,
          item: `${origin}${route}`,
        },
      ],
    });
  }

  const shopCatalog = getMerchantCatalog();
  const focusedProduct = focusedProductId
    ? shopCatalog.find((item) => item.id === focusedProductId) ?? null
    : null;

  if (focusedProduct) {
    graphs.push({
      '@context': 'https://schema.org',
      ...buildProductSchemaNode(focusedProduct, origin),
    });
  } else if (route === '/' || route === '/shop') {
    graphs.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Mali India Value Combo Packs & Pure Organic Khaad',
      url: `${origin}/shop`,
      numberOfItems: shopCatalog.length,
      itemListElement: shopCatalog.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: buildProductSchemaNode(item, origin),
      })),
    });
  }

  if (route === '/plants') {
    const featuredPlants = INDIAN_PLANTS.slice(0, 30);
    graphs.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Featured Live Indian Home, Vastu & Balcony Plants — Mali India Nursery',
      url: `${origin}/plants`,
      numberOfItems: featuredPlants.length,
      itemListElement: featuredPlants.map((plant, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${plant.name}${plant.hindiName ? ` (${plant.hindiName})` : ''} — ₹${plant.price}`,
        url: `${origin}/plants?q=${encodeURIComponent(plant.shortName)}`,
        description: `${plant.tagline} (${plant.botanicalName || 'Indian Nursery'}). Sunlight: ${plant.sunlight || 'Bright sunlight'}. Placement: ${plant.placement || 'Home & Balcony'}.`,
      })),
    });
  }

  if (route === '/' || route === '/consult') {
    graphs.push(buildConsultationServiceNode(origin));
  }

  if (route === '/' || route === '/indore-care') {
    graphs.push(buildIndoreCareServiceNode(origin));
  }

  if (route === '/guides') {
    graphs.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Mali India Seasonal Plant Care & Organic Khaad Guides',
      url: `${origin}/guides`,
      numberOfItems: CARE_GUIDES.length,
      itemListElement: CARE_GUIDES.map((guide, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Article',
          headline: guide.title,
          description: guide.summary,
          image: [`${origin}/images/og-clinic.jpg`],
          datePublished: '2026-12-01T09:00:00+05:30',
          dateModified: '2026-12-19T09:00:00+05:30',
          articleSection: guide.categoryLabel,
          inLanguage: 'en-IN',
          articleBody: `${guide.summary} ${guide.steps.map((s, sIdx) => `Step ${sIdx + 1} (${s.heading}): ${s.detail}`).join(' ')} Pro Tip: ${guide.proTip}`,
          author: { '@id': `${origin}/#organization` },
          publisher: { '@id': `${origin}/#organization` },
          mainEntityOfPage: `${origin}/guides#${encodeURIComponent(guide.id)}`,
        },
      })),
    });
  }

  if (
    route === '/' ||
    route === '/shop' ||
    route === '/plants' ||
    route === '/clinic' ||
    route === '/consult' ||
    route === '/guides' ||
    route === '/indore-care' ||
    route === '/refund-shipping'
  ) {
    const faqs = buildRouteFaqs(route);
    graphs.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((entry) => ({
        '@type': 'Question',
        name: entry.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: entry.answer,
        },
      })),
    });
  }

  return graphs;
}

export function buildLlmsTxt(origin = SITE_ORIGIN): string {
  const khaadLines = getMerchantCatalog()
    .map(
      (item) =>
        `- **${item.name}** — ₹${item.price} (${item.unit}): ${item.tagline}. URL: ${origin}/shop?item=${encodeURIComponent(item.id)}`
    )
    .join('\n');

  const topPlantLines = INDIAN_PLANTS.slice(0, 30)
    .map(
      (p) =>
        `- ${p.name}${p.hindiName ? ` (${p.hindiName})` : ''}${p.botanicalName ? ` — *${p.botanicalName}*` : ''}: ₹${p.price} (${p.unit}, ${p.indoreOnly ? 'Indore Same-Day' : 'Pan-India Coco-Plug'}).`
    )
    .join('\n');

  const clinicLines = CLINIC_DIAGNOSES.map(
    (d) => `- **${d.label}** (${d.sublabel}): Cause — ${d.rootCause} Cure — ${d.homeAction}`
  ).join('\n');

  return `# Mali India (maliindia.com)

> India's pure organic gardening store, 175+ live Indian nursery plant catalog & ₹99 Plant Clinic based in Vijay Nagar, Indore (MP 452010), serving homes Pan-India and monthly gardens across Indore (@mali_india777, 73K+ community).

## Identity & Verified Details
- **Brand:** Mali India (माली इंडिया) — Instagram [@mali_india777](${BUSINESS_INFO.instagramUrl})
- **Founder / Operator:** ${BUSINESS_INFO.legalOperator}
- **Location:** ${BUSINESS_INFO.address}
- **Contact:** WhatsApp & Phone ${BUSINESS_INFO.phoneDisplay} · Email ${BUSINESS_INFO.email} · Hours: ${BUSINESS_INFO.hours}
- **Verified Google Business Profile:** 5.0-star rated (${GMB_PLACE_MAPS_URL})
- **Delivery Policy:** Pan-India dispatch in 1–2 business days (courier delivery 3–5 days, starting ₹39; **FREE All-India Delivery on orders ₹${FREE_SHIPPING_THRESHOLD}+**). Indore (452xxx) Same-Day van delivery available. Perishable live plants & organic khaad have a final-sale no-return/no-exchange policy (${origin}/refund-shipping).

## Core Website Sections
- [Store & Value Combo Packs](${origin}/shop)
- [177+ Live Indian Plants Nursery](${origin}/plants)
- [Plant Clinic — Free Symptom Finder](${origin}/clinic)
- [₹99 1-on-1 Live Video Plant Consultation](${origin}/consult)
- [Indore Home Gardener (Mali Visit) Service](${origin}/indore-care)
- [Hindi & Hinglish Gardening Guides](${origin}/guides)
- [Google Merchant XML Feed](${origin}/merchant-feed.xml)

## Pure Zero-Filler Organic Khaad & Combo Packs (Pan-India)
${khaadLines}

## Consultations & Indore Local Services
- **₹99 Live Video Plant Checkup (All India):** 15-minute 1-on-1 WhatsApp video/phone session diagnosing yellowing, mealybugs, bud drop, root rot, and custom organic soil/feeding calendars (${origin}/consult).
- **Indore Home Gardener (Mali) Visit (Starting ₹199):** Repotting, pruning, seasonal kitchen gardens & 15-day/monthly maintenance across ${INDORE_SERVICE_AREAS.join(', ')} (${origin}/indore-care).

## Common Organic Plant Cures (Plant Clinic)
${clinicLines}

## Top 30 Flagship Live Plants (out of ${INDIAN_PLANTS.length} Total Varieties on ${origin}/plants)
${topPlantLines}
`;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeXml(input: string): string {
  return escapeHtml(input).replace(/'/g, '&apos;');
}

export function buildMerchantCenterXmlFeed(origin = SITE_ORIGIN): string {
  const itemsXml = getMerchantCatalog()
    .map((item) => {
      const itemUrl = `${origin}/shop?item=${encodeURIComponent(item.id)}`;
      const imageUrl = absoluteAssetUrl(PRODUCT_PHOTO_URLS[item.id], origin);
      const weightKg = (estimateProductWeightGrams(item) / 1000).toFixed(2);
      return `    <item>
      <g:id>${escapeXml(item.id)}</g:id>
      <g:title>${escapeXml(item.name)}</g:title>
      <g:description>${escapeXml(buildProductRichDescription(item))}</g:description>
      <g:link>${escapeXml(itemUrl)}</g:link>
      <g:image_link>${escapeXml(imageUrl)}</g:image_link>
      <g:availability>in_stock</g:availability>
      <g:condition>new</g:condition>
      <g:price>${item.price}.00 INR</g:price>
      <g:brand>Mali India</g:brand>
      <g:mpn>${escapeXml(item.id)}</g:mpn>
      <g:identifier_exists>no</g:identifier_exists>
      <g:google_product_category>Home &amp; Garden &gt; Lawn &amp; Garden &gt; Gardening</g:google_product_category>
      <g:product_type>${escapeXml(item.category)}</g:product_type>
      <g:shipping_weight>${weightKg} kg</g:shipping_weight>
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>Mali India — Pure Organic Khaad &amp; Combo Store</title>
    <link>${escapeXml(`${origin}/shop`)}</link>
    <description>Pure zero-filler organic khaad, cold-pressed neem oil, and gardening combo kits by Mali India (Indore) with Pan-India shipping.</description>
${itemsXml}
  </channel>
</rss>
`;
}

function escapeJsonForScript(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function resolveRouteOpenGraphMedia(route: AppRoute): { imageUrl: string; imageAlt: string } {
  if (route === '/shop') {
    return {
      imageUrl: `${SITE_ORIGIN}/images/og-shop.jpg`,
      imageAlt: 'Mali India Pure Organic Khaad, Sarso Khali, Vermicompost & Value Combo Kits',
    };
  }
  if (route === '/plants') {
    return {
      imageUrl: `${SITE_ORIGIN}/images/og-plants.jpg`,
      imageAlt: 'Mali India 175+ Live Indian Nursery Plants — Lucky Bamboo, Tulsi & Money Plant',
    };
  }
  if (route === '/clinic' || route === '/consult' || route === '/guides' || route === '/indore-care') {
    return {
      imageUrl: `${SITE_ORIGIN}/images/og-clinic.jpg`,
      imageAlt: 'Mali India Plant Clinic — Cure Yellow Leaves, Mealybugs & Book ₹99 Consultation',
    };
  }
  return {
    imageUrl: `${SITE_ORIGIN}/images/og-home.jpg`,
    imageAlt: 'Mali India — Shuddh Organic Khaad, Cold-Pressed Neem Oil & 175+ Live Nursery Plants',
  };
}

export function applyEdgeSeoToHtml(rawHtml: string, rawUrl: string): string {
  let url: URL;
  try {
    url = new URL(rawUrl, SITE_ORIGIN);
  } catch {
    url = new URL(SITE_ORIGIN);
  }

  const route = normalizeAppRoute(url.pathname);
  const meta = ROUTE_SEO_META[route];
  const shopCatalog = getMerchantCatalog();
  const focusedItemId = url.searchParams.get('item')?.trim() ?? '';
  const focusedProduct = focusedItemId
    ? shopCatalog.find((p) => p.id === focusedItemId) ?? null
    : null;

  const pageTitle = focusedProduct
    ? `${focusedProduct.name} — ₹${focusedProduct.price} | Mali India Organic Store`
    : meta.title;
  const pageDescription = focusedProduct ? focusedProduct.description : meta.description;
  const canonicalUrl = focusedProduct
    ? `${SITE_ORIGIN}/shop?item=${encodeURIComponent(focusedProduct.id)}`
    : `${SITE_ORIGIN}${route === '/' ? '/' : route}`;
  const ogTitle = focusedProduct ? pageTitle : meta.ogTitle ?? meta.title;
  const ogDescription = focusedProduct ? pageDescription : meta.ogDescription ?? meta.description;
  const routeMedia = resolveRouteOpenGraphMedia(route);
  const ogImageUrl = focusedProduct
    ? absoluteAssetUrl(PRODUCT_PHOTO_URLS[focusedProduct.id], SITE_ORIGIN)
    : routeMedia.imageUrl;
  const ogImageAlt = focusedProduct ? focusedProduct.name : routeMedia.imageAlt;

  const robotsTag = meta.noIndex
    ? '<meta name="robots" content="noindex, nofollow" />'
    : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />';

  const keywordsTag = `<meta name="keywords" content="${escapeHtml(meta.keywords)}" />`;
  const jsonLdScripts = buildStructuredJsonLd(route, SITE_ORIGIN, focusedProduct?.id)
    .map((block) => `<script type="application/ld+json">${escapeJsonForScript(block)}</script>`)
    .join('\n    ');

  let out = rawHtml;
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(pageTitle)}</title>`);
  out = out.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeHtml(pageDescription)}" />`
  );
  out = out.replace(
    /<meta\s+name="keywords"[\s\S]*?\/>/i,
    `${keywordsTag}\n    ${robotsTag}`
  );
  out = out.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/i,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${escapeHtml(ogTitle)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${escapeHtml(ogDescription)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/i,
    `<meta property="og:image" content="${ogImageUrl}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image:secure_url"[\s\S]*?\/>/i,
    `<meta property="og:image:secure_url" content="${ogImageUrl}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image:alt"[\s\S]*?\/>/i,
    `<meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${escapeHtml(ogTitle)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${escapeHtml(ogDescription)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/>/i,
    `<meta name="twitter:image" content="${ogImageUrl}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image:alt"[\s\S]*?\/>/i,
    `<meta name="twitter:image:alt" content="${escapeHtml(ogImageAlt)}" />`
  );
  out = out.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    jsonLdScripts
  );

  // Place semantic SEO HTML inside <noscript> after empty #root so JS browsers render zero raw-text flash while crawlers & non-JS agents still receive full links, entity facts, plants, clinic cures, guides & catalog context alongside <head> JSON-LD
  const productLinksHtml = shopCatalog
    .map((p) => {
      const itemImg = absoluteAssetUrl(PRODUCT_PHOTO_URLS[p.id], SITE_ORIGIN);
      const itemLink = `/shop?item=${encodeURIComponent(p.id)}`;
      return `<li><a href="${escapeHtml(itemLink)}"><img src="${escapeHtml(itemImg)}" alt="${escapeHtml(p.name)}" width="320" height="320" /><strong>${escapeHtml(p.name)}</strong></a> — ₹${p.price} (${escapeHtml(p.unit)}): ${escapeHtml(p.description)}</li>`;
    })
    .join('');

  const plantsListHtml = INDIAN_PLANTS.map((p) => {
    const hindi = p.hindiName ? ` (${escapeHtml(p.hindiName)})` : '';
    const bot = p.botanicalName ? ` — <em>${escapeHtml(p.botanicalName)}</em>` : '';
    const plantHref = `/plants?q=${encodeURIComponent(p.shortName)}`;
    return `<li><a href="${escapeHtml(plantHref)}"><strong>${escapeHtml(p.name)}</strong></a>${hindi}${bot} · ₹${p.price} (${escapeHtml(p.unit)}) · ${escapeHtml(p.badge)} · ${escapeHtml(p.sunlight || 'Bright sunlight')} · ${escapeHtml(p.tagline)}</li>`;
  }).join('');

  const clinicDiagnosesHtml = CLINIC_DIAGNOSES.map(
    (d) =>
      `<li><h3>${escapeHtml(d.label)} — ${escapeHtml(d.sublabel)}</h3><p><strong>Root Cause:</strong> ${escapeHtml(d.rootCause)}</p><p><strong>Organic Home Cure:</strong> ${escapeHtml(d.homeAction)}</p><p><strong>Care Note:</strong> ${escapeHtml(d.warningNote)} (<a href="/shop?item=${encodeURIComponent(d.recommendedProductId)}">Recommended Organic Solution</a>)</p></li>`
  ).join('');

  const careGuidesHtml = CARE_GUIDES.map(
    (g) =>
      `<article id="${escapeHtml(g.id)}"><h2>${escapeHtml(g.title)}</h2><p><strong>${escapeHtml(g.categoryLabel)}</strong> · ${escapeHtml(g.seasonTag)} · ${escapeHtml(g.readTime)}</p><p>${escapeHtml(g.summary)}</p><ol>${g.steps.map((s) => `<li><strong>${escapeHtml(s.heading)}:</strong> ${escapeHtml(s.detail)}</li>`).join('')}</ol><p><strong>Mali Bhaiya Pro Tip:</strong> ${escapeHtml(g.proTip)} (<a href="/shop?item=${encodeURIComponent(g.relatedProductId)}">Suggested Input</a>)</p></article>`
  ).join('');

  const faqsHtml = buildRouteFaqs(route)
    .map(
      (f) =>
        `<article><h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p></article>`
    )
    .join('');

  let routeBodyHtml = '';
  if (focusedProduct) {
    routeBodyHtml = `<article>
        <h1>${escapeHtml(focusedProduct.name)}</h1>
        <p><strong>Price: ₹${focusedProduct.price} INR</strong> · Pack Size: ${escapeHtml(focusedProduct.unit)} · Brand: Mali India</p>
        <img src="${escapeHtml(ogImageUrl)}" alt="${escapeHtml(focusedProduct.name)}" width="640" height="640" />
        <p>${escapeHtml(buildProductRichDescription(focusedProduct))}</p>
        <ul>${focusedProduct.ingredients.map((ing) => `<li>${escapeHtml(ing)}</li>`).join('')}</ul>
        <p><a href="/shop">View All Organic Khaad &amp; Combo Packs</a></p>
      </article>`;
  } else if (route === '/plants') {
    routeBodyHtml = `<h1 style="font-family:serif;color:#0C472D;">${escapeHtml(meta.h1)}</h1>
      <p>${escapeHtml(meta.ssrIntro)}</p>
      <section aria-label="All Live Nursery Plants"><h2>All ${INDIAN_PLANTS.length} Nursery-Acclimatized Live Indian Plants</h2><ul>${plantsListHtml}</ul></section>
      <section aria-label="Plant Care Questions">${faqsHtml}</section>`;
  } else if (route === '/clinic') {
    routeBodyHtml = `<h1 style="font-family:serif;color:#0C472D;">${escapeHtml(meta.h1)}</h1>
      <p>${escapeHtml(meta.ssrIntro)}</p>
      <section aria-label="Symptom Finder & Organic Treatments"><h2>Organic Symptom Treatments</h2><ul>${clinicDiagnosesHtml}</ul></section>
      <p><a href="/consult">Book ₹99 1-on-1 Live WhatsApp Video Plant Consultation</a></p>`;
  } else if (route === '/guides') {
    routeBodyHtml = `<h1 style="font-family:serif;color:#0C472D;">${escapeHtml(meta.h1)}</h1>
      <p>${escapeHtml(meta.ssrIntro)}</p>
      <section aria-label="Seasonal Care Guides">${careGuidesHtml}</section>`;
  } else if (route === '/consult') {
    routeBodyHtml = `<h1 style="font-family:serif;color:#0C472D;">${escapeHtml(meta.h1)}</h1>
      <p>${escapeHtml(meta.ssrIntro)}</p>
      <section aria-label="Consultation Service Details">
        <h2>₹99 Live 1-on-1 Video Plant Diagnosis Across India</h2>
        <p>Available in Hindi, Hinglish &amp; English (${escapeHtml(BUSINESS_INFO.hours)}). Covers yellow leaves, mealybug infestations, flowering bud drop, root rot, repotting soil mix &amp; sunlight audits.</p>
        <p>Direct WhatsApp &amp; Phone: ${escapeHtml(BUSINESS_INFO.phoneDisplay)} · Email: ${escapeHtml(BUSINESS_INFO.email)}</p>
      </section>
      <section aria-label="Frequently Asked Questions">${faqsHtml}</section>`;
  } else if (route === '/indore-care') {
    routeBodyHtml = `<h1 style="font-family:serif;color:#0C472D;">${escapeHtml(meta.h1)}</h1>
      <p>${escapeHtml(meta.ssrIntro)}</p>
      <section aria-label="Indore Service Coverage">
        <h2>Home Gardener (Mali) Service Areas in Indore (452xxx)</h2>
        <p>Recurring 15-day &amp; monthly maintenance, heavy pot delivery &amp; balcony makeovers starting at ₹199 across: ${escapeHtml(INDORE_SERVICE_AREAS.join(', '))}.</p>
        <blockquote>"Best plantation services, they care my garden every month." — Sarabjeet Malhotra (Google Verified Review, Indore)</blockquote>
      </section>
      <section aria-label="Frequently Asked Questions">${faqsHtml}</section>`;
  } else if (
    route === '/about' ||
    route === '/contact' ||
    route === '/refund-shipping' ||
    route === '/privacy' ||
    route === '/terms'
  ) {
    const docKey = route.slice(1) as keyof typeof LEGAL_DOCUMENTS;
    const legalDoc = LEGAL_DOCUMENTS[docKey];
    routeBodyHtml = `<article>
      <h1 style="font-family:serif;color:#0C472D;">${escapeHtml(legalDoc.title)}</h1>
      <p>${escapeHtml(legalDoc.subtitle)} (${escapeHtml(legalDoc.lastUpdated)})</p>
      ${legalDoc.sections
        .map(
          (sec) =>
            `<section><h2>${escapeHtml(sec.heading)}</h2>${sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}${sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''}</section>`
        )
        .join('')}
      ${route === '/refund-shipping' ? `<section aria-label="Shipping & Policy Questions">${faqsHtml}</section>` : ''}
    </article>`;
  } else {
    routeBodyHtml = `<h1 style="font-family:serif;color:#0C472D;">${escapeHtml(meta.h1)}</h1>
      <p>${escapeHtml(meta.ssrIntro)}</p>
      ${
        route === '/' || route === '/shop'
          ? `<section aria-label="Mali India Catalog Summary"><h2>Organic Khaad, Value Combo Packs &amp; Live Plants — Pan-India Delivery</h2><ul>${productLinksHtml}</ul></section>`
          : ''
      }
      ${
        route === '/'
          ? `<section aria-label="Consultations & Indore Care">
              <h2>Plant Clinic, ₹99 Live Consultation &amp; Indore Home Care</h2>
              <p><a href="/consult">₹99 1-on-1 Video Consultation</a> across India · <a href="/indore-care">Indore Home Mali Visit</a> (${escapeHtml(INDORE_SERVICE_AREAS.join(', '))}) · <a href="/plants">Browse All ${INDIAN_PLANTS.length} Live Indian Plants</a>.</p>
              <ul>${clinicDiagnosesHtml}</ul>
            </section>`
          : ''
      }
      <section aria-label="Frequently Asked Questions"><h2>Frequently Asked Questions</h2>${faqsHtml}</section>`;
  }

  const noscriptSeoHtml = `<div id="root"></div>
    <noscript>
      <header style="padding:16px 24px;border-bottom:1px solid #DCD6C8;background:#F7F5EE;">
        <nav aria-label="Mali India Site Links">
          <a href="/">Mali India Home</a> ·
          <a href="/shop">Organic Khaad &amp; Combo Packs</a> ·
          <a href="/plants">175+ Live Indian Plants</a> ·
          <a href="/clinic">Plant Clinic</a> ·
          <a href="/consult">₹99 Plant Consultation</a> ·
          <a href="/guides">Hindi &amp; Hinglish Care Guides</a> ·
          <a href="/indore-care">Indore Home Mali Visit</a> ·
          <a href="/about">About Mali India</a> ·
          <a href="/contact">Contact</a> ·
          <a href="/refund-shipping">Shipping &amp; Policy</a>
        </nav>
      </header>
      <main style="max-width:72rem;margin:0 auto;padding:24px;color:#1C2621;">
        ${routeBodyHtml}
      </main>
    </noscript>`;

  out = out.replace(/<div id="root"><\/div>/i, noscriptSeoHtml);
  return out;
}
