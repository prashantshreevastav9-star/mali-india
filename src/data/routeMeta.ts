import type { AppRoute } from '../types';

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
    ssrIntro:
      'How Mali India handles order delivery details and consultation bookings securely in compliance with India DPDP Act, 2023.',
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
    description:
      'Check real-time dispatch & courier status for your Mali India order using your order reference ID and phone number.',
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
