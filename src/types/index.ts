export type AppRoute =
  | '/'
  | '/plants'
  | '/shop'
  | '/clinic'
  | '/consult'
  | '/indore-care'
  | '/guides'
  | '/about'
  | '/contact'
  | '/privacy'
  | '/terms'
  | '/refund-shipping'
  | '/track'
  | '/admin';

export type PlantCategory =
  | 'All Plants'
  | 'Sacred & Vastu'
  | 'Kitchen & Spices'
  | 'Medicinal & Ayurvedic'
  | 'Fragrant & Puja Flowers'
  | 'Balcony Blooms'
  | 'Air-Purifying Indoor'
  | 'Fruits & Edibles';

export type StoreCategory =
  | 'All'
  | 'Combo Packs'
  | 'Organic Khaad'
  | 'Live Plants';

export type SunlightLevel = 'Full Sun' | 'Morning Sun' | 'Bright Indirect' | 'Low Light';
export type WaterNeed = 'Daily Light' | 'Every 2-3 Days' | 'Weekly';
export type PlantTag =
  | 'Vastu'
  | 'Medicinal'
  | 'Fragrant'
  | 'Air Purifier'
  | 'Edible'
  | 'Pet Safe'
  | 'Low Care'
  | 'Flowering';

export type IllustrationKey =
  | 'vermicompost'
  | 'rose-booster'
  | 'microgreens'
  | 'neem-oil'
  | 'bone-meal'
  | 'lucky-bamboo'
  | 'desi-seeds'
  | 'pruning-shears'
  | 'sacred-tulsi'
  | 'curry-leaf'
  | 'medicinal-aloe'
  | 'jasmine-mogra'
  | 'hibiscus-gudhal'
  | 'flowering-gulab'
  | 'climber-aparajita'
  | 'indoor-palm'
  | 'snake-leaf'
  | 'money-vine'
  | 'succulent-jade'
  | 'citrus-nimbu';

export interface DosageRow {
  plantType: string;
  dosage: string;
  frequency: string;
}

export interface Product {
  id: string;
  name: string;
  shortName: string;
  hindiName?: string;
  botanicalName?: string;
  isLivePlant?: boolean;
  plantCategory?: Exclude<PlantCategory, 'All Plants'>;
  category: Exclude<StoreCategory, 'All'>;
  price: number;
  compareAtPrice?: number;
  isPopular?: boolean;
  unit: string;
  badge: string;
  indoreOnly?: boolean;
  sunlight?: SunlightLevel;
  water?: WaterNeed;
  placement?: string;
  tags?: PlantTag[];
  searchAliases?: string;
  tagline: string;
  description: string;
  ingredients: string[];
  dosageGuide: DosageRow[];
  bestTime: string;
  illustration: IllustrationKey;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type SymptomKey =
  | 'yellowing'
  | 'no-flowers'
  | 'pests-fungus'
  | 'winter-indoor';

export interface SymptomDiagnosis {
  key: SymptomKey;
  label: string;
  sublabel: string;
  rootCause: string;
  homeAction: string;
  warningNote: string;
  recommendedProductId: string;
  bookingPreFill: string;
}

export interface CareGuide {
  id: string;
  title: string;
  categoryLabel: string;
  readTime: string;
  seasonTag: string;
  summary: string;
  illustration: IllustrationKey;
  steps: {
    heading: string;
    detail: string;
  }[];
  proTip: string;
  relatedProductId: string;
  bookingIssue: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  serviceUsed: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type LegalDocKey =
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'refund-shipping';

export interface LegalDocument {
  key: LegalDocKey;
  route: Exclude<AppRoute, '/' | '/plants' | '/shop' | '/clinic' | '/consult' | '/indore-care' | '/guides'>;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}
