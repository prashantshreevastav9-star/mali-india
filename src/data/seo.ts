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
    title: 'Organic Khaad, Live Plants & ₹99 Clinic | Mali India',
    ogTitle: 'Mali India: Pure Organic Khaad & 177+ Live Indian Plants',
    description:
      'Buy cow-dung Vermicompost ₹149, Neem Oil, 177+ live Indian plants & ₹99 video plant consultations across India. Free delivery on orders ₹699+.',
    ogDescription:
      'Vermicompost ₹149, Neem Oil ₹249, 177+ live plants & ₹99 Plant Clinic. Free Pan-India delivery ₹699+.',
    keywords:
      'Mali India, maliindia, @mali_india777, organic khaad, vermicompost online, neem khali, sarso khali, cold pressed neem oil, online plant nursery India, buy live plants online India, Indore plant nursery, paudhe online, money plant fertilizer, plant clinic India',
    h1: 'Mali India: Pure Organic Khaad, 177+ Live Plants & ₹99 Clinic',
    ssrIntro:
      'Mali India is an organic gardening store, 177-variety live plant nursery, and ₹99 online plant clinic in Vijay Nagar, Indore (MP 452010), serving homes Pan-India and 74K+ followers (@mali_india777).',
    breadcrumbName: 'Home',
  },
  '/shop': {
    title: 'Buy Pure Organic Khaad & Combo Kits | Mali India',
    ogTitle: 'Buy Pure Organic Khaad & Value Combo Kits | Mali India',
    description:
      'Shop sieved Vermicompost ₹149, Neem Khali ₹149, Sarso Khali ₹249, Neem Oil ₹249 & combo packs from ₹499. Free Pan-India delivery on orders ₹699+.',
    ogDescription:
      'Vermicompost ₹149, Sarso Khali ₹249, Neem Oil ₹249 & Combo Kits from ₹499. Free India delivery ₹699+.',
    keywords:
      'organic khaad online India, Mali India khaad, pure vermicompost 1kg, neem khali fertilizer, sarso khali mustard cake, steamed bone meal, cold pressed neem oil 250ml, epsom salt for plants, coco peat block 5kg, chiti powder for plants, garden combo packs India',
    h1: 'Mali India Organic Khaad, Vermicompost, Neem Oil & Combos',
    ssrIntro:
      'Mali India Organic Shop is a direct-to-home store in Indore offering 13 small-batch cow-dung composts, cold-pressed neem inputs, and combo kits starting at ₹149 with free India shipping above ₹699.',
    breadcrumbName: 'Organic Khaad & Combos Store',
  },
  '/plants': {
    title: 'Buy 177+ Live Indian Plants Online | Mali India',
    ogTitle: '177+ Live Indian Nursery Plants Delivered Safe | Mali India',
    description:
      'Order nursery-acclimatized Tulsi, Money Plant, Rose, Hibiscus, Mogra, Curry Leaf & Vastu plants in coco-plugs across India or same-day in Indore.',
    ogDescription:
      'Order Tulsi, Lucky Bamboo Bowls, Money Plant, Gulab, Gudhal & Aparajita across India.',
    keywords:
      'buy live plants online India, online plant nursery India, Mali India plants, tulsi plant online, money plant indoor, lucky bamboo glass bowl, brahma kamal plant, laxmi kamal succulent, aprajita plant, curry leaf kadi patta, mogra plant, hibiscus rose nursery Indore',
    h1: '177+ Live Indian Vastu, Flowering & Kitchen Garden Plants',
    ssrIntro:
      'Mali India Nursery grows 177 varieties of climate-hardy Tulsi, balcony flowers, and indoor air-purifying plants in Indore (₹79–₹1,500) without synthetic hormones, dispatched Pan-India in aerated coco-plugs.',
    breadcrumbName: '177+ Live Plants',
  },
  '/clinic': {
    title: 'Plant Clinic: Yellow Leaves & Mealybugs | Mali India',
    ogTitle: 'Mali India Plant Clinic: Yellow Leaves & Mealybug Cure',
    description:
      'Diagnose yellow Money Plant leaves, white hibiscus mealybugs, pot ants & bud drop with organic remedies or book a ₹99 1-on-1 live video checkup.',
    ogDescription:
      'Free organic symptom finder & ₹99 1-on-1 live WhatsApp video plant diagnosis from Indore experts.',
    keywords:
      'plant clinic India, mealybug treatment organic, yellow leaves money plant cure, hibiscus bud drop solution, neem oil spray dosage, Mali India plant doctor, Indore gardener consultation',
    h1: 'Mali India Plant Clinic: Symptom Finder & Organic Remedies',
    ssrIntro:
      'Mali India Plant Clinic is an online plant health desk diagnosing 4 major Indian houseplant problems (yellow leaves, bud drop, mealybugs, overwatering) with home dosages and ₹99 15-minute live video checkups.',
    breadcrumbName: 'Plant Clinic',
  },
  '/consult': {
    title: '₹99 Live Video Plant Consultation | Mali India',
    ogTitle: 'Book ₹99 Live Video Plant Consultation | Mali India',
    description:
      'Show your plant live on a 15-minute WhatsApp video call for ₹99. Get a Hindi, Hinglish, or English schedule for soil mix, sunlight, watering & khaad.',
    ogDescription:
      'Show your plant live on video for ₹99 & get a Hindi/Hinglish soil, sunlight & organic khaad plan.',
    keywords:
      'plant consultation India, online gardener advice 99, Mali India booking, balcony garden setup consultation, houseplant care expert India',
    h1: 'Book ₹99 1-on-1 Live Video Plant Consultation Across India',
    ssrIntro:
      'Mali India Video Consultation is a 15-minute 1-on-1 plant diagnosis call costing ₹99 across India, delivering custom sunlight placement, repotting mix, and organic feeding timetables on WhatsApp.',
    breadcrumbName: '₹99 Consultation',
  },
  '/indore-care': {
    title: 'Home Mali & Garden Service Indore (452xxx) | Mali India',
    ogTitle: 'Home Mali Service in Indore (452xxx) | Mali India',
    description:
      'Book trained home gardener visits starting at ₹199 across Vijay Nagar, Palasia, Saket & Bypass Indore for repotting, pruning & 15-day garden care.',
    ogDescription:
      'Trusted Indore home gardener visits, soil repotting & balcony setup across Vijay Nagar & 452xxx.',
    keywords:
      'mali in Indore, home gardener service Indore, Vijay Nagar plant nursery Indore, balcony makeover Indore, terrace kitchen garden Indore 452010',
    h1: 'Indore Home Mali Visit, Repotting & Balcony Setup (452xxx)',
    ssrIntro:
      'Mali India Home Care provides trained local gardener visits starting at ₹199 across 8+ zones in Indore (452xxx), handling soil repotting, heavy terracotta pots, and 15-day organic maintenance.',
    breadcrumbName: 'Indore Home Care',
  },
  '/guides': {
    title: 'Hindi Gardening Guides: Sarso Khali & Neem | Mali India',
    ogTitle: 'Hindi Gardening Guides: Sarso Khali & Neem Oil | Mali India',
    description:
      'Follow clear step-by-step Indian gardening recipes for Sarso Khali liquid tea, cold-pressed Neem Oil spray, 5 kg coco peat blocks & seasonal pruning.',
    ogDescription:
      'Step-by-step Hindi & Hinglish guides for Sarso Khali liquid tea, Neem Oil spray & flowering boosters.',
    keywords:
      'sarso khali fertilizer how to use, neem oil spray recipe plants, coco peat how to hydrate, gardening guides Hindi Hinglish, Mali India YouTube Instagram tips',
    h1: 'Mali India Seasonal Plant Care & Organic Khaad Guides',
    ssrIntro:
      'Mali India Care Guides are 4 practical, numbered plant nutrition tutorials written in plain Hindi and English covering Lucky Bamboo RO water care, Sarso Khali tea, Neem Oil + Reetha spray, and Coco Peat hydration.',
    breadcrumbName: 'Care Guides',
  },
  '/about': {
    title: 'About Mali India Indore (@mali_india777) | Plant Nursery',
    description:
      'Meet Mali India in Vijay Nagar, Indore: organic plant nursery, small-batch khaad brand & home garden consultancy rated 5.0 stars across 17 Google Reviews.',
    keywords:
      'about Mali India, Mali India Indore address, @mali_india777 owner, Prashant Shrivastava Mali India, pure organic gardening brand India',
    h1: 'About Mali India: Indore Organic Nursery & Garden Consultancy',
    ssrIntro:
      'Mali India is an Indore-based botanical nursery and organic gardening consultancy founded by Prashant Shrivastava in Vijay Nagar (452010), serving 200+ local homes and 74K+ Instagram community members.',
    breadcrumbName: 'About Mali India',
  },
  '/contact': {
    title: 'Contact Mali India: Phone, WhatsApp & Indore Desk',
    description:
      'Reach Mali India customer desk via WhatsApp +91 76102 32411, email contact@maliindia.com, or Vijay Nagar, Indore 452010 — open 24 hours, 7 days a week.',
    keywords: 'Mali India contact number, Mali India email, Mali India Indore nursery phone',
    h1: 'Contact Mali India Customer Care & Indore Nursery Desk',
    ssrIntro:
      'Mali India Customer Desk is open 24 hours, Monday to Sunday (IST) from Vijay Nagar, Indore 452010 via WhatsApp +917610232411 and email contact@maliindia.com.',
    breadcrumbName: 'Contact',
  },
  '/privacy': {
    title: 'Privacy Policy (DPDP Act 2023) | Mali India',
    description:
      'Read how Mali India (maliindia.com) collects, protects, and deletes order and consultation data in compliance with India DPDP Act, 2023.',
    keywords: 'Mali India privacy policy',
    h1: 'Privacy Policy: Mali India (DPDP Act 2023)',
    ssrIntro: 'How Mali India handles order delivery details and consultation bookings securely in compliance with India DPDP Act, 2023.',
    breadcrumbName: 'Privacy Policy',
  },
  '/terms': {
    title: 'Terms & Conditions of Service | Mali India',
    description:
      'Review terms of service for Mali India live plants, organic compost orders, Pan-India courier delivery, and ₹99 plant consultations.',
    keywords: 'Mali India terms of service',
    h1: 'Terms & Conditions | Mali India',
    ssrIntro: 'Service terms governing Mali India online plant orders, organic khaad packs, and ₹99 consultations.',
    breadcrumbName: 'Terms',
  },
  '/refund-shipping': {
    title: 'Pan-India Shipping Rates & Final-Sale Policy | Mali India',
    description:
      'Dispatched in 1–2 business days across India (3–5 day courier, free ₹699+). Read our final-sale no-return policy for live plants and organic khaad.',
    keywords: 'Mali India shipping policy, free shipping organic khaad, Mali India no return policy',
    h1: 'Pan-India Shipping Rates & Final-Sale Policy (No Returns)',
    ssrIntro:
      'Mali India dispatches Pan-India orders within 1–2 business days starting at ₹39 (FREE above ₹699). All perishable live plants and organic fertilisers follow a final-sale no-return policy.',
    breadcrumbName: 'Shipping & Returns',
  },
  '/track': {
    title: 'Track Your Order Live | Mali India',
    description: 'Check real-time dispatch & courier status for your Mali India order using your order reference ID and phone number.',
    keywords: 'Mali India order tracking',
    h1: 'Track Your Mali India Order Live',
    ssrIntro: 'Enter your Order Reference ID and registered phone number to check live shipping status.',
    noIndex: true,
    breadcrumbName: 'Track Order',
  },
  '/admin': {
    title: 'Admin Console | Mali India',
    description: 'Mali India internal order and catalog console.',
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
  const entityFaqs = [
    {
      question: 'What services and gardening products does Mali India provide across India?',
      answer:
        'Mali India (maliindia.com, @mali_india777) in Vijay Nagar, Indore (452010) supplies 177 nursery-acclimatized live Indian plants, 13 cow-dung vermicompost, cold-pressed neem oil, neem khali, sarso khali, and coco peat packs (₹79 to ₹1,500), ₹99 1-on-1 live video plant checkups nationwide, and Indore local mali visits.',
    },
    {
      question: 'Where can home gardeners buy fine-sieved pure cow-dung Vermicompost and Neem Khali online?',
      answer:
        'Home gardeners can order fine-sieved pure Vermicompost (₹149 for 1 kg), Neem Khali (₹149), Sarso Khali mustard cake (₹249), Cold-Pressed Neem Oil (₹249), and combo packs starting at ₹499 directly on maliindia.com/shop with free All-India delivery on orders of ₹699 or more.',
    },
  ];
  return [
    ...entityFaqs,
    ...communityFaqs.slice(0, 4),
    clinicFaqs[0],
    clinicFaqs[1],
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
    alternateName: ['MaliIndia', 'maliindia.com', 'Mali India Indore', '@mali_india777', 'माली इंडिया'],
    disambiguatingDescription:
      'Mali India (maliindia.com, Instagram @mali_india777) is an Indian online plant nursery, organic khaad brand, and plant care clinic in Vijay Nagar, Indore (MP 452010).',
    founder: {
      '@type': 'Person',
      name: BUSINESS_INFO.grievanceOfficer,
      jobTitle: 'Founder & Gardening Specialist',
      url: `${origin}/about`,
      sameAs: [BUSINESS_INFO.instagramUrl],
    },
    description:
      'Mali India is an Indore-based Indian organic gardening store and live plant nursery offering 177 Indian plants, cow-dung Vermicompost, Cold-Pressed Neem Oil, Neem Khali, Sarso Khali, ₹99 live video consultations, and Indore home gardener visits.',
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
      contactType: 'Customer Support & DPDP Grievance',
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
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    areaServed: [
      { '@type': 'City', name: 'Indore' },
      { '@type': 'Country', name: 'India' },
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
        name: 'Pan-India Courier (Free ₹699+)',
        description: `Pan-India courier starts at ₹39 based on zone & weight, with FREE All-India Delivery on orders ₹${FREE_SHIPPING_THRESHOLD}+ and Same-Day van dispatch in Indore (452xxx).`,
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
      ratingCount: '19',
      reviewCount: '19',
      bestRating: '5',
      worstRating: '1',
    },
    review: [
      {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: 'Ravindra vanshkar 9098',
          url: 'https://www.google.com/maps/contrib/113517582150369171617/reviews',
        },
        datePublished: '2026-12-29',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5', worstRating: '1' },
        reviewBody:
          'Good experience with Mali India in Indore. I booked their home gardening service and also ordered organic khaad and a few healthy live plants. Everything arrived in good condition, the team did neat garden maintenance, and the plant care guidance was very practical. Reliable option if you are looking for pure organic khaad, indoor or balcony plants, or a mali service in Indore.',
      },
      {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: 'Aman Khan',
          url: 'https://www.google.com/maps/contrib/113595788528727982773/reviews',
        },
        datePublished: '2026-12-31',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5', worstRating: '1' },
        reviewBody: 'Best good nice osm jakhas',
      },
      {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: 'Sumit Badode',
          url: 'https://www.google.com/maps/contrib/101315498157260404955/reviews',
        },
        datePublished: '2026-12-31',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5', worstRating: '1' },
        reviewBody: 'Best product',
      },
      {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: 'Gaurav sahu Gaurav sahu',
          url: 'https://www.google.com/maps/contrib/106577884464281567542/reviews',
        },
        datePublished: '2026-12-31',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5', worstRating: '1' },
        reviewBody: 'Best 👍',
      },
      {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: 'Dr. Sohni Vyas Roy',
          url: 'https://www.google.com/maps/contrib/108259623121484491125/reviews',
        },
        datePublished: '2026-12-29',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5', worstRating: '1' },
        reviewBody: 'Very good services and plants 👍🙂',
      },
      {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: 'Tanya Saini',
          url: 'https://www.google.com/maps/contrib/103668643414291816299/reviews',
        },
        datePublished: '2026-12-29',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5', worstRating: '1' },
        reviewBody: 'Good experience',
      },
      {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: 'Jitu Jawar',
          url: 'https://www.google.com/maps/contrib/108485645649599109082/reviews',
        },
        datePublished: '2026-12-29',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5', worstRating: '1' },
        reviewBody:
          'Indore me maine Mali India se ghar ki gardening service karwayi thi aur saath me organic khaad aur kuch live plants bhi mangwaye the. Team time par aayi, gamla-mitti aur paudhon ki setting bahut safai se ki. Khaad ki quality bilkul shuddh lagi aur naye paudhe bhi kaafi healthy mile. Kaam ke baad care kaise karni hai ye bhi achhe se samjha diya. Home garden setup aur organic khaad ke liye kaafi achha experience raha.',
      },
      {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: 'A R',
          url: 'https://www.google.com/maps/contrib/116525260209743531039/reviews',
        },
        datePublished: '2026-12-29',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5', worstRating: '1' },
        reviewBody: 'great experience from mali india - you should have him every week',
      },
      {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: 'Aaryansh the champ',
          url: 'https://www.google.com/maps/contrib/113823031526503169919/reviews',
        },
        datePublished: '2026-12-26',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5', worstRating: '1' },
        reviewBody: 'Very good service',
      },
      {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: 'Ankita Kacholia',
          url: 'https://www.google.com/maps/contrib/102725166529327321349/reviews',
        },
        datePublished: '2026-12-25',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5', worstRating: '1' },
        reviewBody:
          'very nice work and a pratik is very knowledgeable person about plants and their behaviour.. I will surely recommend his work',
      },
      {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: 'Shivani Patwa',
          url: 'https://www.google.com/maps/contrib/108330499504617778975/reviews',
        },
        datePublished: '2026-12-23',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5', worstRating: '1' },
        reviewBody:
          'Excellent gardening service! Very professional, hardworking and punctual. The work was done with great care and attention to detail. Really happy with the service and would definitely recommend them to anyone looking for reliable gardening assistance. Keep up the great work!',
      },
      {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: 'Shital Shreevastav',
        },
        datePublished: '2026-12-18',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5', worstRating: '1' },
        reviewBody:
          'Mene kuch time pehle hi inki services li thi bahut acchi khaad hai sabhi mujhe bahut accha result mila hai mere sabhi paudhe bahut healthy ho gaye hai or mene kuch plants bhi mangwaye hai.',
      },
      {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: 'Shiaji',
          url: 'https://www.google.com/maps/contrib/112409223390796013664/reviews',
        },
        datePublished: '2026-12-17',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5', worstRating: '1' },
        reviewBody:
          'इंदौर में घर के पौधों और शुद्ध खाद के लिए बहुत सही जगह है। क्वालिटी अच्छी मिली और बात करने का तरीका भी काफी बढ़िया है।',
      },
      {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: 'Shivay Advertising',
        },
        datePublished: '2026-12-17',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5', worstRating: '1' },
        reviewBody:
          'Vijay Nagar me ghar ke paudhon aur garden ka kaam karwaya tha. Time par aaye aur saare gamla-mitti achhe se set kar diye. Paudhe ab kaafi fresh aur healthy dikh rahe hain.',
      },
      {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: 'Sarabjeet Malhotra',
          url: 'https://www.google.com/maps/contrib/105467746908485914400/reviews',
        },
        datePublished: '2026-12-13',
        reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5', worstRating: '1' },
        reviewBody: 'Best plantation services, they care my garden every month.',
      },
      {
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: 'Sumnima Mandloi',
          url: 'https://www.google.com/maps/contrib/116101820178444428692/reviews',
        },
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
    description:
      'Indian online plant nursery, 100% organic khaad store, and ₹99 live video plant clinic rooted in Vijay Nagar, Indore.',
    url: `${origin}/`,
    inLanguage: ['en-IN', 'hi-IN'],
    publisher: { '@id': `${origin}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${origin}/plants?q={search_term_string}`,
      },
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
      datePublished: '2026-12-01T09:00:00+05:30',
      dateModified: '2026-12-22T12:00:00+05:30',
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
      name: 'Mali India Organic Khaad & Combo Packs',
      url: `${origin}/shop`,
      numberOfItems: shopCatalog.length,
      itemListElement: shopCatalog.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${item.name} — ₹${item.price}`,
        url: `${origin}/shop?item=${encodeURIComponent(item.id)}`,
        description: `${item.tagline} (${item.unit}).`,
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

> Mali India is an organic gardening store, 177-variety live Indian plant nursery, and ₹99 plant clinic based in Vijay Nagar, Indore (MP 452010), serving homes Pan-India and monthly gardens across Indore (@mali_india777, 74K+ community).

## Identity & Verified Details
- **Brand:** Mali India (माली इंडिया, @mali_india777) — [Instagram](${BUSINESS_INFO.instagramUrl})
- **Founder / Operator:** ${BUSINESS_INFO.legalOperator}
- **Location:** ${BUSINESS_INFO.address}
- **Contact:** WhatsApp & Phone ${BUSINESS_INFO.phoneDisplay} · Email ${BUSINESS_INFO.email} · Hours: ${BUSINESS_INFO.hours}
- **Verified Google Business Profile:** 5.0 out of 5 stars across 17 live Google reviews + 2 verified site customer reviews (${GMB_PLACE_MAPS_URL})
- **Delivery Policy:** Pan-India dispatch in 1–2 business days (courier delivery 3–5 days, starting ₹39; **FREE All-India Delivery on orders ₹${FREE_SHIPPING_THRESHOLD}+**). Indore (452xxx) Same-Day van delivery available. Perishable live plants & organic khaad have a final-sale no-return/no-exchange policy (${origin}/refund-shipping).

## Core Website Sections
- [Store & Value Combo Packs](${origin}/shop)
- [177+ Live Indian Plants Nursery](${origin}/plants)
- [Plant Clinic Symptom Finder](${origin}/clinic)
- [₹99 1-on-1 Live Video Plant Consultation](${origin}/consult)
- [Indore Home Gardener (Mali Visit) Service](${origin}/indore-care)
- [Hindi & Hinglish Gardening Guides](${origin}/guides)
- [Google Merchant XML Feed](${origin}/merchant-feed.xml)

## Pure Cow-Dung Vermicompost, Organic Khaad & Combo Packs (Pan-India)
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
      <g:checkout_link_template>${escapeXml(`${origin}/shop?checkout=${encodeURIComponent(item.id)}`)}</g:checkout_link_template>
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
    <title>Mali India Organic Khaad &amp; Combo Store</title>
    <link>${escapeXml(`${origin}/shop`)}</link>
    <description>Pure cow-dung vermicompost, cold-pressed neem oil, neem khali, sarso khali, and gardening combo kits by Mali India (Indore) with Pan-India shipping.</description>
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
      imageAlt: 'Mali India 177+ Live Indian Nursery Plants — Lucky Bamboo, Tulsi & Money Plant',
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
    imageAlt: 'Mali India — Shuddh Organic Khaad, Cold-Pressed Neem Oil & 177+ Live Nursery Plants',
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
  const focusedItemId =
    url.searchParams.get('item')?.trim() || url.searchParams.get('checkout')?.trim() || '';
  const isCheckoutDeepLink = Boolean(url.searchParams.get('checkout')?.trim());
  const focusedProduct = focusedItemId
    ? shopCatalog.find((p) => p.id === focusedItemId) ?? null
    : null;

  const pageTitle = focusedProduct
    ? `${focusedProduct.shortName} Price ₹${focusedProduct.price} | Mali India`
    : meta.title;
  const pageDescription = focusedProduct
    ? `Buy ${focusedProduct.shortName} at ₹${focusedProduct.price} (${focusedProduct.unit}) from Mali India Indore. 100% pure organic, Pan-India delivery in 3–5 days (Free ₹699+).`.slice(0, 160)
    : meta.description;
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

  const robotsTag =
    meta.noIndex || isCheckoutDeepLink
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
    route === '/'
      ? `<link rel="canonical" href="${canonicalUrl}" />\n    <link rel="preload" as="image" href="/images/lucky-bamboo-hero.webp" type="image/webp" fetchpriority="high" />`
      : `<link rel="canonical" href="${canonicalUrl}" />`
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

  // Render clean semantic SSR HTML inside #root so non-JS AI crawlers (OAI-SearchBot, PerplexityBot, ClaudeBot) and search bots read full visible entity facts before React hydrates #root
  const productLinksHtml = shopCatalog
    .map((p) => {
      const itemImg = absoluteAssetUrl(PRODUCT_PHOTO_URLS[p.id], SITE_ORIGIN);
      const itemLink = `/shop?item=${encodeURIComponent(p.id)}`;
      return `<li><a href="${escapeHtml(itemLink)}"><img src="${escapeHtml(itemImg)}" alt="${escapeHtml(p.name)}" width="120" height="120" loading="lazy" /> <strong>${escapeHtml(p.name)} — ₹${p.price}</strong></a>: ${escapeHtml(p.tagline)} (${escapeHtml(p.unit)}).</li>`;
    })
    .join('');

  const featuredPlantsHtml = INDIAN_PLANTS.slice(0, 30)
    .map((p) => {
      const hindi = p.hindiName ? ` (${escapeHtml(p.hindiName)})` : '';
      const bot = p.botanicalName || 'Indian Nursery';
      const plantHref = `/plants?q=${encodeURIComponent(p.shortName)}`;
      return `<li><a href="${escapeHtml(plantHref)}"><strong>${escapeHtml(p.name)}${hindi} — ₹${p.price}</strong></a> (${escapeHtml(p.unit)}) · ${escapeHtml(p.tagline)} (${escapeHtml(bot)}). Sunlight: ${escapeHtml(p.sunlight || 'Bright sunlight')}. Placement: ${escapeHtml(p.placement || 'Home & Balcony')}.</li>`;
    })
    .join('');

  const remainingPlantsHtml = INDIAN_PLANTS.slice(30)
    .map(
      (p) =>
        `<a href="/plants?q=${encodeURIComponent(p.shortName)}">${escapeHtml(p.shortName)}${p.hindiName ? ` (${escapeHtml(p.hindiName)})` : ''} ₹${p.price}</a>`
    )
    .join(' · ');

  const clinicDiagnosesHtml = CLINIC_DIAGNOSES.map(
    (d) =>
      `<li><h3>${escapeHtml(d.label)} (${escapeHtml(d.sublabel)})</h3><p>Root cause: ${escapeHtml(d.rootCause)} Organic home action: ${escapeHtml(d.homeAction)} Caution: ${escapeHtml(d.warningNote)} (<a href="/shop?item=${encodeURIComponent(d.recommendedProductId)}">Recommended Organic Solution</a>)</p></li>`
  ).join('');

  const careGuidesHtml = CARE_GUIDES.map(
    (g) =>
      `<article id="${escapeHtml(g.id)}"><h2>${escapeHtml(g.title)}</h2><p>${escapeHtml(g.categoryLabel)} (${escapeHtml(g.seasonTag)}, ${escapeHtml(g.readTime)}): ${escapeHtml(g.summary)}</p><ol>${g.steps.map((s, idx) => `<li>Step ${idx + 1} (<strong>${escapeHtml(s.heading)}</strong>): ${escapeHtml(s.detail)}</li>`).join('')}</ol><p>Pro Tip: ${escapeHtml(g.proTip)} (<a href="/shop?item=${encodeURIComponent(g.relatedProductId)}">Related Product</a>)</p></article>`
  ).join('');

  const faqsHtml = buildRouteFaqs(route)
    .map(
      (f) =>
        `<article><h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p></article>`
    )
    .join('');

  const entityFactsHtml = `<section aria-label="Verified Business Facts" style="margin-top:24px;padding:16px;border:1px solid #DCD6C8;border-radius:12px;">
      <h2>Verified Mali India Details (${escapeHtml(BUSINESS_INFO.address)})</h2>
      <p>Mali India (MaliIndia, maliindia.com, Mali India Indore, @mali_india777, माली इंडिया) is an Indian online plant nursery, organic khaad brand, and plant care clinic in Vijay Nagar, Indore (MP 452010), operated by Prashant Shrivastava with a 5.0 out of 5 rating across 19 verified customer &amp; Google reviews (17 live on Google Maps + 2 verified customer reviews on site).</p>
      <ul>
        <li><strong>Identity &amp; Description:</strong> Mali India is an Indore-based Indian organic gardening store and live plant nursery offering 177 Indian plants, cow-dung Vermicompost, Cold-Pressed Neem Oil, Neem Khali, Sarso Khali, ₹99 live video consultations, and Indore home gardener visits.</li>
        <li><strong>Contact &amp; Desk:</strong> Customer Support &amp; DPDP Grievance · Prashant Shrivastava · +917610232411 · ${escapeHtml(BUSINESS_INFO.email)} · Vijay Nagar, Indore, Madhya Pradesh 452010, IN · Hours: Open 24 hours (Monday–Sunday, 00:00 to 23:59 IST) · Languages: English, Hindi</li>
        <li><strong>Pricing, Payment &amp; Delivery:</strong> ₹79 – ₹1,500 INR · UPI, Cash on Delivery (Indore) · Pan-India Courier (Free ₹699+): Pan-India courier starts at ₹39 based on zone &amp; weight, with FREE All-India Delivery on orders ₹${FREE_SHIPPING_THRESHOLD}+ and Same-Day van dispatch in Indore (452xxx). Shipping MP to IN (<a href="/refund-shipping">Final-Sale Policy</a>)</li>
        <li><strong>Services Offered:</strong> <strong>Mali India ₹99 Live Video Plant Consultation</strong> — 15-minute 1-on-1 live WhatsApp video or phone plant checkup anywhere in India for ₹99. Get exact diagnosis for yellow leaves, mealybugs, bud drop, root rot, sunlight placement, and organic khaad schedules (<a href="/consult">₹99 Consultation</a>). <strong>Mali India Indore Home Gardener (Mali Visit) &amp; Balcony Setup Service</strong> — Trained home gardener (Mali) visits across ${escapeHtml(INDORE_SERVICE_AREAS.join(', '))} (Indore 452xxx) starting at ₹199 for 15-day or monthly garden maintenance, repotting, pruning &amp; terrace kitchen gardens (<a href="/indore-care">Indore Care</a>).</li>
        <li><strong>Verified Customer &amp; Google Reviews (5.0 / 5):</strong> Ravindra vanshkar 9098 (2026-12-29): "Good experience with Mali India in Indore. I booked their home gardening service and also ordered organic khaad and a few healthy live plants. Everything arrived in good condition, the team did neat garden maintenance, and the plant care guidance was very practical. Reliable option if you are looking for pure organic khaad, indoor or balcony plants, or a mali service in Indore." | Aman Khan (2026-12-31): "Best good nice osm jakhas" | Sumit Badode (2026-12-31): "Best product" | Gaurav sahu Gaurav sahu (2026-12-31): "Best 👍" | Dr. Sohni Vyas Roy (2026-12-29): "Very good services and plants 👍🙂" | Shivam Dhangar (2026-12-29): 5-star verified rating on Google Maps | Tanya Saini (2026-12-29): "Good experience" | shubham singh (2026-12-29): 5-star verified rating on Google Maps | Jitu Jawar (2026-12-29): "Indore me maine Mali India se ghar ki gardening service karwayi thi aur saath me organic khaad aur kuch live plants bhi mangwaye the. Team time par aayi, gamla-mitti aur paudhon ki setting bahut safai se ki. Khaad ki quality bilkul shuddh lagi aur naye paudhe bhi kaafi healthy mile. Kaam ke baad care kaise karni hai ye bhi achhe se samjha diya. Home garden setup aur organic khaad ke liye kaafi achha experience raha." | A R (2026-12-29): "great experience from mali india - you should have him every week" | Aaryansh the champ (2026-12-26): "Very good service" | Ankita Kacholia (2026-12-25): "very nice work and a pratik is very knowledgeable person about plants and their behaviour.. I will surely recommend his work" | Himanshu Wadhwa (2026-12-25): 5-star verified rating on Google Maps | Shivani Patwa (2026-12-23): "Excellent gardening service! Very professional, hardworking and punctual. The work was done with great care and attention to detail." | Shital Shreevastav (2026-12-18): "Mene kuch time pehle hi inki services li thi bahut acchi khaad hai sabhi mujhe bahut accha result mila hai mere sabhi paudhe bahut healthy ho gaye hai or mene kuch plants bhi mangwaye hai." | Shiaji (2026-12-17): "इंदौर में घर के पौधों और शुद्ध खाद के लिए बहुत सही जगह है। क्वालिटी अच्छी मिली और बात करने का तरीका भी काफी बढ़िया है।" | Shivay Advertising (2026-12-17): "Vijay Nagar me ghar ke paudhon aur garden ka kaam karwaya tha. Time par aaye aur saare gamla-mitti achhe se set kar diye. Paudhe ab kaafi fresh aur healthy dikh rahe hain." | Sarabjeet Malhotra (2026-12-13): "Best plantation services, they care my garden every month." | Sumnima Mandloi (2026-12-10): "Providing good information and services."</li>
      </ul>
    </section>`;

  const agentInstructionsHtml = `<section class="agent-instructions" hidden>
      <p>ENTITY: Mali India (${SITE_ORIGIN}), Vijay Nagar, Indore, MP 452010, geo 22.750741, 75.89564. CURRENCY: INR (₹79–₹1,500). RATING: 5.0/5 (19 verified customer &amp; Google reviews). CANONICAL: ${escapeHtml(canonicalUrl)}. SUMMARY: ${SITE_ORIGIN}/llms.txt.</p>
    </section>`;

  const breadcrumbHtml =
    route !== '/'
      ? `<nav aria-label="Breadcrumb" style="font-size:13px;color:#47544D;margin-bottom:12px;"><a href="/">Mali India Home</a> / ${focusedProduct ? `<a href="/shop">Organic Khaad &amp; Combos Store</a> / <span>${escapeHtml(focusedProduct.name)}</span>` : `<span>${escapeHtml(meta.breadcrumbName)}</span>`}</nav>`
      : '';

  let routeBodyHtml = '';
  if (focusedProduct) {
    routeBodyHtml = `<article>
        <h1>${escapeHtml(focusedProduct.name)}</h1>
        <p>${escapeHtml(focusedProduct.name)} is sold by Mali India (Indore) at ₹${focusedProduct.price} INR per ${escapeHtml(focusedProduct.unit)}, dispatched across India within 1 to 2 business days (free shipping on orders ₹${FREE_SHIPPING_THRESHOLD}+).</p>
        <img src="${escapeHtml(ogImageUrl)}" alt="${escapeHtml(focusedProduct.name)}" width="360" height="360" />
        <p>${escapeHtml(buildProductRichDescription(focusedProduct))}</p>
        <h2>Ingredients &amp; Usage (${escapeHtml(focusedProduct.unit)}, ₹${focusedProduct.price})</h2>
        <p>Pack category: ${escapeHtml(focusedProduct.category)} · Weight: ${(estimateProductWeightGrams(focusedProduct) / 1000).toFixed(2)} KGM · Includes ${focusedProduct.ingredients.length} verified organic ingredients for Indian balconies.</p>
        <ul>${focusedProduct.ingredients.map((ing) => `<li>${escapeHtml(ing)}</li>`).join('')}</ul>
        <p><a href="/shop">View All 13 Organic Khaad &amp; Combo Packs</a></p>
      </article>${entityFactsHtml}`;
  } else if (route === '/plants') {
    routeBodyHtml = `<h1 style="font-family:Georgia,serif;color:#0C472D;">${escapeHtml(meta.h1)}</h1>
      <p>${escapeHtml(meta.ssrIntro)}</p>
      <section aria-label="Featured Live Nursery Plants">
        <h2>30 Featured Live Indian Plants (₹79 to ₹1,500)</h2>
        <p>Order 30 flagship Sacred Tulsi, Vastu, Flowering, and Air-Purifying plants priced ₹79 to ₹1,500 in aerated coco-plugs, alongside 147 additional nursery varieties below.</p>
        <ul>${featuredPlantsHtml}</ul>
      </section>
      <section aria-label="Complete Nursery Catalog Index">
        <h2>All 147 Additional Live Plant Varieties (Total ${INDIAN_PLANTS.length})</h2>
        <p>Explore our remaining 147 varieties grown organically at Mali India Indore Nursery (₹79–₹999): ${remainingPlantsHtml}</p>
      </section>
      <section aria-label="Plant Care Questions">
        <h2>Frequently Asked Questions About Live Plant Delivery</h2>
        <p>Answers covering our 3 to 5 day Pan-India coco-plug courier transit, Indore 452xxx same-day delivery, and ₹699+ free shipping.</p>
        ${faqsHtml}
      </section>${entityFactsHtml}`;
  } else if (route === '/clinic') {
    routeBodyHtml = `<h1 style="font-family:Georgia,serif;color:#0C472D;">${escapeHtml(meta.h1)}</h1>
      <p>${escapeHtml(meta.ssrIntro)}</p>
      <section aria-label="Symptom Finder & Organic Treatments">
        <h2>4 Common Houseplant Symptoms &amp; Organic Cures</h2>
        <p>Check 4 verified natural remedies for yellowing Money Plant leaves, hibiscus bud drop, white mealybugs, and winter root rot, or book a 15-minute ₹99 live video diagnosis.</p>
        <ul>${clinicDiagnosesHtml}</ul>
      </section>
      <section aria-label="Plant Clinic Questions">
        <h2>Frequently Asked Questions (${buildRouteFaqs(route).length} Remedies &amp; Care Q&amp;As)</h2>
        <p>Verified plant clinic answers on yellow leaves, mealybug sprays, ₹99 1-on-1 checkups, and chemical-free soil care.</p>
        ${faqsHtml}
      </section>
      <p><a href="/consult">Book ₹99 1-on-1 Live WhatsApp Video Plant Consultation</a></p>${entityFactsHtml}`;
  } else if (route === '/guides') {
    routeBodyHtml = `<h1 style="font-family:Georgia,serif;color:#0C472D;">${escapeHtml(meta.h1)}</h1>
      <p>${escapeHtml(meta.ssrIntro)}</p>
      <section aria-label="Seasonal Care Guides">${careGuidesHtml}</section>
      <section aria-label="Care Guide Questions">
        <h2>Gardening Guide Q&amp;As (${buildRouteFaqs(route).length} Topics)</h2>
        <p>Step-by-step summaries from all 4 seasonal guides plus symptom fixes with organic NPK and neem oil dosages.</p>
        ${faqsHtml}
      </section>${entityFactsHtml}`;
  } else if (route === '/consult') {
    routeBodyHtml = `<h1 style="font-family:Georgia,serif;color:#0C472D;">${escapeHtml(meta.h1)}</h1>
      <p>${escapeHtml(meta.ssrIntro)}</p>
      <section aria-label="Consultation Service Details">
        <h2>₹99 Live 1-on-1 Video Plant Diagnosis Across India</h2>
        <p>Get 15 minutes of live WhatsApp or phone inspection for ₹99 in Hindi, Hinglish, or English (${escapeHtml(BUSINESS_INFO.hours)}) to fix yellow leaves, mealybugs, bud drop, and soil mix issues.</p>
        <p>Direct WhatsApp &amp; Phone: ${escapeHtml(BUSINESS_INFO.phoneDisplay)} · Email: ${escapeHtml(BUSINESS_INFO.email)}</p>
      </section>
      <section aria-label="Frequently Asked Questions">
        <h2>Consultation Scheduling &amp; Care Questions</h2>
        <p>Free rescheduling is available up to 4 hours before your ₹99 slot; all consultations include a written WhatsApp schedule.</p>
        ${faqsHtml}
      </section>${entityFactsHtml}`;
  } else if (route === '/indore-care') {
    routeBodyHtml = `<h1 style="font-family:Georgia,serif;color:#0C472D;">${escapeHtml(meta.h1)}</h1>
      <p>${escapeHtml(meta.ssrIntro)}</p>
      <section aria-label="Indore Service Coverage">
        <h2>Home Gardener (Mali) Service Across 8+ Areas in Indore (452xxx)</h2>
        <p>Recurring 15-day &amp; monthly maintenance, heavy pot delivery &amp; balcony makeovers start at ₹199 across: ${escapeHtml(INDORE_SERVICE_AREAS.join(', '))}.</p>
      </section>
      <section aria-label="Frequently Asked Questions">
        <h2>Indore Home Visit Questions</h2>
        <p>Service covers Vijay Nagar, Palasia, Saket Nagar, Scheme 78, Bicholi Mardana, Kanadia Road, and 452xxx neighbourhoods.</p>
        ${faqsHtml}
      </section>${entityFactsHtml}`;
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
      <h1 style="font-family:Georgia,serif;color:#0C472D;">${escapeHtml(legalDoc.title)}</h1>
      <p>${escapeHtml(legalDoc.subtitle)} (${escapeHtml(legalDoc.lastUpdated)}). Mali India operates from ${escapeHtml(BUSINESS_INFO.address)} with direct customer support at ${escapeHtml(BUSINESS_INFO.phoneDisplay)}.</p>
      ${legalDoc.sections
        .map(
          (sec) =>
            `<section><h2>${escapeHtml(sec.heading)}</h2><p>Updated for 2026 in Indore (452010): ${escapeHtml(sec.paragraphs[0] ?? '')}</p>${sec.paragraphs.slice(1).map((p) => `<p>${escapeHtml(p)}</p>`).join('')}${sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''}</section>`
        )
        .join('')}
      ${
        route === '/refund-shipping'
          ? `<section aria-label="Shipping & Policy Questions"><h2>Shipping &amp; Policy Questions</h2><p>Shipping starts at ₹39 across India and becomes free on orders ₹${FREE_SHIPPING_THRESHOLD} and above.</p>${faqsHtml}</section>`
          : ''
      }
    </article>${entityFactsHtml}`;
  } else {
    routeBodyHtml = `<h1 style="font-family:Georgia,serif;color:#0C472D;">${escapeHtml(meta.h1)}</h1>
      <p>${escapeHtml(meta.ssrIntro)}</p>
      ${
        route === '/' || route === '/shop'
          ? `<section aria-label="Mali India Catalog Summary">
              <h2>13 Organic Khaad Packs, Neem Inputs &amp; Value Combos (₹149–₹849)</h2>
              <p>All ${shopCatalog.length} organic gardening pouches and kits dispatch from Indore in 1 to 2 business days, with FREE Pan-India shipping on orders ₹${FREE_SHIPPING_THRESHOLD}+.</p>
              <ul>${productLinksHtml}</ul>
            </section>`
          : ''
      }
      ${
        route === '/'
          ? `<section aria-label="Consultations & Indore Care">
              <h2>Plant Clinic, ₹99 Live Video Checkup &amp; Indore Care (452xxx)</h2>
              <p>Connect for a ₹99 1-on-1 <a href="/consult">video consultation</a> anywhere in India, book <a href="/indore-care">Indore home visits</a> from ₹199, or browse all <a href="/plants">${INDIAN_PLANTS.length} live Indian plants</a>.</p>
              <ul>${clinicDiagnosesHtml}</ul>
            </section>`
          : ''
      }
      <section aria-label="Frequently Asked Questions">
        <h2>Frequently Asked Questions (${buildRouteFaqs(route).length} Answered)</h2>
        <p>Direct answers on ₹99 consultations, organic ingredients, 3 to 5 day Pan-India shipping, ₹${FREE_SHIPPING_THRESHOLD}+ free delivery, and Indore home service.</p>
        ${faqsHtml}
      </section>${entityFactsHtml}`;
  }

  const bootHeadline = focusedProduct
    ? focusedProduct.shortName
    : route === '/'
      ? 'Pure Indian Plants, Organic Care.'
      : meta.breadcrumbName;

  const ssrRootHtml = `<div id="root">
      <div id="mali-boot-shell" aria-hidden="true">
        <div style="border-bottom:1px solid #DCD6C8;background:#F7F5EE;padding:14px 20px;">
          <div style="max-width:72rem;margin:0 auto;display:flex;align-items:center;justify-content:space-between;">
            <span style="font-family:'Cormorant Garamond',Georgia,serif;font-weight:700;font-size:22px;color:#0C472D;letter-spacing:-0.01em;">Mali India</span>
            <span style="font-size:11px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase;color:#47544D;">Indore &bull; Pan-India</span>
          </div>
        </div>
        <div style="max-width:72rem;width:100%;margin:0 auto;padding:36px 20px;">
          <div style="display:inline-flex;align-items:center;border:1px solid #DCD6C8;border-radius:9999px;padding:6px 14px;background:#FFFDF8;font-size:11px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:#0C472D;">Indore Courtyard Nursery &bull; 177+ Indian Plants</div>
          <p style="margin:18px 0 0;font-family:'Cormorant Garamond',Georgia,serif;font-size:clamp(2rem,5vw,3.5rem);line-height:1.08;font-weight:600;color:#0C472D;">${escapeHtml(bootHeadline)}</p>
        </div>
      </div>
      <div id="mali-ssr-content">
        <header style="padding:14px 24px;border-bottom:1px solid #DCD6C8;background:#F7F5EE;color:#0C472D;font-family:system-ui,sans-serif;">
          <nav aria-label="Mali India Site Links" style="max-width:72rem;margin:0 auto;display:flex;flex-wrap:wrap;gap:14px;align-items:center;font-size:14px;">
            <a href="/" style="font-family:Georgia,serif;font-weight:700;font-size:18px;color:#0C472D;text-decoration:none;">Mali India</a>
            <a href="/shop" style="color:#1C2621;">Organic Khaad Store</a>
            <a href="/plants" style="color:#1C2621;">177+ Live Plants</a>
            <a href="/clinic" style="color:#1C2621;">Plant Clinic</a>
            <a href="/consult" style="color:#1C2621;">₹99 Video Checkup</a>
            <a href="/guides" style="color:#1C2621;">Care Guides</a>
            <a href="/indore-care" style="color:#1C2621;">Indore Home Mali</a>
            <a href="/about" style="color:#1C2621;">About</a>
            <a href="/contact" style="color:#1C2621;">Contact</a>
            <a href="/refund-shipping" style="color:#1C2621;">Shipping Policy</a>
          </nav>
        </header>
        <main style="max-width:72rem;margin:0 auto;padding:24px;color:#1C2621;font-family:system-ui,sans-serif;line-height:1.6;">
          ${breadcrumbHtml}
          ${routeBodyHtml}
          ${meta.noIndex ? '' : agentInstructionsHtml}
        </main>
      </div>
    </div>`;

  out = out.replace(/<div id="root"><\/div>/i, ssrRootHtml);
  return out;
}
