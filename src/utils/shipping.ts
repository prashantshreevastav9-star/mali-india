import type { Product } from '../types';

export type ShippingLang = 'en' | 'hi' | 'hinglish';

export const FREE_SHIPPING_THRESHOLD = 699;

export type ShippingZoneId =
  | 'indore-local'
  | 'mp-nearby'
  | 'west-central'
  | 'metro-roi'
  | 'remote-ne-hills';

export interface ShippingLocationInput {
  pincode?: string;
  city?: string;
  stateName?: string;
  address?: string;
}

export interface ShippingCartEntry {
  product: Pick<Product, 'id' | 'unit' | 'category' | 'price' | 'indoreOnly' | 'isLivePlant'>;
  quantity: number;
}

export interface ShippingQuote {
  zoneId: ShippingZoneId;
  zoneLabel: string;
  detectedPlace: string;
  locationKnown: boolean;
  isIndore: boolean;
  indoreBlocked: boolean;
  estimatedWeightGrams: number;
  estimatedWeightKg: number;
  weightSlabLabel: string;
  etaLabel: string;
  baseShippingFee: number;
  finalShippingFee: number;
  qualifiesFree: boolean;
  amountForFree: number;
  savedAmount: number;
  freeThreshold: number;
}

export interface PopularCityPreset {
  city: string;
  state: string;
  pincode: string;
  zoneId: ShippingZoneId;
}

export const POPULAR_DELIVERY_CITIES: PopularCityPreset[] = [
  { city: 'Indore', state: 'Madhya Pradesh', pincode: '452010', zoneId: 'indore-local' },
  { city: 'Bhopal', state: 'Madhya Pradesh', pincode: '462001', zoneId: 'mp-nearby' },
  { city: 'Ujjain', state: 'Madhya Pradesh', pincode: '456001', zoneId: 'mp-nearby' },
  { city: 'Mumbai', state: 'Maharashtra', pincode: '400001', zoneId: 'west-central' },
  { city: 'Pune', state: 'Maharashtra', pincode: '411038', zoneId: 'west-central' },
  { city: 'Delhi', state: 'Delhi NCR', pincode: '110001', zoneId: 'west-central' },
  { city: 'Jaipur', state: 'Rajasthan', pincode: '302001', zoneId: 'west-central' },
  { city: 'Bengaluru', state: 'Karnataka', pincode: '560001', zoneId: 'metro-roi' },
  { city: 'Guwahati', state: 'Assam', pincode: '781001', zoneId: 'remote-ne-hills' },
];

const EXACT_WEIGHT_GRAMS: Record<string, number> = {
  'combo-terrace-potting-pro': 8300,
  'combo-gulab-gudhal-bloom': 4400,
  'combo-money-plant-indoor': 3900,
  'combo-pest-ant-shield': 2750,
  'coco-peat-5kg-block': 5000,
  'vermicompost-neem-blend': 1100,
  'neem-khali-1kg': 1100,
  'sarso-khali-1kg': 1100,
  'epsom-salt-1kg': 1100,
  'chiti-powder-1kg': 1100,
  'coco-peat-1kg-brick': 1100,
  'bone-meal-wood-ash': 1100,
  'cold-pressed-neem-oil': 550,
  'lucky-bamboo-glass-bowl': 2200,
  'divya-kamal-trio-combo': 750,
};

export function estimateProductWeightGrams(
  product: Pick<Product, 'id' | 'unit' | 'category' | 'indoreOnly' | 'isLivePlant'>
): number {
  const fixed = EXACT_WEIGHT_GRAMS[product.id];
  if (fixed) return fixed;

  const u = product.unit.toLowerCase();
  if (u.includes('5 kg') || u.includes('5kg')) return 5000;
  if (u.includes('2 kg') || u.includes('2kg')) return 2100;
  if (u.includes('1 kg') || u.includes('1kg')) return 1100;
  if (u.includes('8"') || u.includes('7"')) return 1800;
  if (u.includes('6"') || u.includes('5.5"')) return 950;
  if (u.includes('5"')) return 600;
  if (u.includes('4.5"') || u.includes('4"') || u.includes('3.5"')) return 380;
  if (u.includes('bulb') || u.includes('rhizome') || u.includes('tuber') || u.includes('cutting') || u.includes('plug')) {
    return 320;
  }
  return product.indoreOnly ? 1600 : 450;
}

export function estimateCartWeightGrams(items: ShippingCartEntry[]): number {
  if (items.length === 0) return 0;
  const contentGrams = items.reduce(
    (sum, entry) => sum + estimateProductWeightGrams(entry.product) * entry.quantity,
    0
  );
  // Add ~120g outer 5-ply box + tape + coco-moss wrap cushion
  return contentGrams + 120;
}

interface CityHint {
  aliases: string[];
  label: string;
  state: string;
  zoneId: ShippingZoneId;
}

const CITY_HINTS: CityHint[] = [
  // Indore
  { aliases: ['indore', 'इंदौर', 'vijay nagar indore', 'bhawarkua', 'palasia', 'rajwada', 'bicholi mardana', 'rau', 'mhow'], label: 'Indore', state: 'Madhya Pradesh', zoneId: 'indore-local' },
  // MP Nearby
  { aliases: ['bhopal', 'भोपाल'], label: 'Bhopal', state: 'Madhya Pradesh', zoneId: 'mp-nearby' },
  { aliases: ['ujjain', 'उज्जैन'], label: 'Ujjain', state: 'Madhya Pradesh', zoneId: 'mp-nearby' },
  { aliases: ['dewas', 'देवास'], label: 'Dewas', state: 'Madhya Pradesh', zoneId: 'mp-nearby' },
  { aliases: ['jabalpur', 'जबलपुर'], label: 'Jabalpur', state: 'Madhya Pradesh', zoneId: 'mp-nearby' },
  { aliases: ['gwalior', 'ग्वालियर'], label: 'Gwalior', state: 'Madhya Pradesh', zoneId: 'mp-nearby' },
  { aliases: ['ratlam'], label: 'Ratlam', state: 'Madhya Pradesh', zoneId: 'mp-nearby' },
  { aliases: ['pithampur', 'dhar'], label: 'Dhar / Pithampur', state: 'Madhya Pradesh', zoneId: 'mp-nearby' },
  { aliases: ['khandwa', 'khargone', 'burhanpur', 'mandsaur', 'neemuch', 'sagar', 'rewa', 'satna', 'chhindwara', 'sehore', 'vidisha', 'katni', 'shivpuri', 'morena', 'singrauli', 'shajapur', 'narmadapuram', 'hoshangabad', 'itarsi', 'barwani', 'betul', 'guna', 'damoh', 'mandideep'], label: 'Madhya Pradesh City', state: 'Madhya Pradesh', zoneId: 'mp-nearby' },
  // West & Central Border (MH, GJ, RJ, CG, Delhi NCR, UP)
  { aliases: ['mumbai', 'navi mumbai', 'thane', 'kalyan', 'dombivli', 'mira road', 'मुंबई'], label: 'Mumbai', state: 'Maharashtra', zoneId: 'west-central' },
  { aliases: ['pune', 'pimpri', 'chinchwad', 'पुणे'], label: 'Pune', state: 'Maharashtra', zoneId: 'west-central' },
  { aliases: ['nagpur'], label: 'Nagpur', state: 'Maharashtra', zoneId: 'west-central' },
  { aliases: ['nashik', 'nasik'], label: 'Nashik', state: 'Maharashtra', zoneId: 'west-central' },
  { aliases: ['aurangabad', 'chhatrapati sambhajinagar', 'solapur', 'kolhapur', 'amravati', 'akola', 'jalgaon', 'sangli'], label: 'Maharashtra City', state: 'Maharashtra', zoneId: 'west-central' },
  { aliases: ['ahmedabad', 'amdavad', 'gandhinagar', 'अहमदाबाद'], label: 'Ahmedabad', state: 'Gujarat', zoneId: 'west-central' },
  { aliases: ['surat', 'सूरत'], label: 'Surat', state: 'Gujarat', zoneId: 'west-central' },
  { aliases: ['vadodara', 'baroda'], label: 'Vadodara', state: 'Gujarat', zoneId: 'west-central' },
  { aliases: ['rajkot', 'bhavnagar', 'jamnagar', 'anand', 'bharuch', 'vapi', 'valsad'], label: 'Gujarat City', state: 'Gujarat', zoneId: 'west-central' },
  { aliases: ['jaipur', 'जयपुर'], label: 'Jaipur', state: 'Rajasthan', zoneId: 'west-central' },
  { aliases: ['udaipur', 'jodhpur', 'kota', 'ajmer', 'bikaner', 'alwar', 'bhilwara', 'banswara', 'chittorgarh'], label: 'Rajasthan City', state: 'Rajasthan', zoneId: 'west-central' },
  { aliases: ['raipur', 'bilaspur', 'bhilai', 'durg', 'korba', 'jagdalpur'], label: 'Chhattisgarh City', state: 'Chhattisgarh', zoneId: 'west-central' },
  { aliases: ['new delhi', 'delhi', 'दिल्ली', 'dwarka', 'rohini', 'saket delhi'], label: 'Delhi NCR', state: 'Delhi', zoneId: 'west-central' },
  { aliases: ['noida', 'greater noida'], label: 'Noida', state: 'Uttar Pradesh (NCR)', zoneId: 'west-central' },
  { aliases: ['gurugram', 'gurgaon'], label: 'Gurugram', state: 'Haryana (NCR)', zoneId: 'west-central' },
  { aliases: ['faridabad', 'ghaziabad'], label: 'Delhi NCR', state: 'NCR Region', zoneId: 'west-central' },
  { aliases: ['lucknow', 'लखनऊ'], label: 'Lucknow', state: 'Uttar Pradesh', zoneId: 'west-central' },
  { aliases: ['kanpur', 'agra', 'varanasi', 'banaras', 'prayagraj', 'allahabad', 'meerut', 'jhansi', 'mathura', 'bareilly', 'aligarh', 'gorakhpur', 'ayodhya'], label: 'Uttar Pradesh City', state: 'Uttar Pradesh', zoneId: 'west-central' },
  // Remote NE / J&K / Hills / Islands
  { aliases: ['guwahati', 'dispur', 'silchar', 'dibrugarh', 'jorhat', 'tezpur'], label: 'Guwahati / Assam', state: 'Assam', zoneId: 'remote-ne-hills' },
  { aliases: ['shillong', 'imphal', 'agartala', 'aizawl', 'kohima', 'dimapur', 'itanagar', 'gangtok', 'namchi'], label: 'North-East India', state: 'North-East', zoneId: 'remote-ne-hills' },
  { aliases: ['srinagar', 'jammu', 'anantnag', 'baramulla', 'leh', 'ladakh', 'kargil', 'katra', 'udhampur'], label: 'Jammu / Kashmir / Ladakh', state: 'J&K / Ladakh', zoneId: 'remote-ne-hills' },
  { aliases: ['port blair', 'andaman', 'nicobar', 'lakshadweep', 'kavaratti'], label: 'Island Territory', state: 'Andaman / Lakshadweep', zoneId: 'remote-ne-hills' },
  { aliases: ['shimla', 'manali', 'kullu', 'dharamshala', 'palampur', 'spiti', 'kinnaur'], label: 'Himachal Hills', state: 'Himachal Pradesh', zoneId: 'remote-ne-hills' },
  // Metro North / South / East (ROI)
  { aliases: ['bengaluru', 'bangalore', 'बेंगलुरु'], label: 'Bengaluru', state: 'Karnataka', zoneId: 'metro-roi' },
  { aliases: ['mysuru', 'mysore', 'mangalore', 'mangaluru', 'hubli', 'belgaum', 'udupi'], label: 'Karnataka City', state: 'Karnataka', zoneId: 'metro-roi' },
  { aliases: ['hyderabad', 'secunderabad', 'हैदराबाद'], label: 'Hyderabad', state: 'Telangana', zoneId: 'metro-roi' },
  { aliases: ['warangal', 'nizamabad', 'khammam', 'karimnagar'], label: 'Telangana City', state: 'Telangana', zoneId: 'metro-roi' },
  { aliases: ['chennai', 'चेन्नई'], label: 'Chennai', state: 'Tamil Nadu', zoneId: 'metro-roi' },
  { aliases: ['coimbatore', 'madurai', 'trichy', 'tiruchirappalli', 'salem', 'vellore', 'tirunelveli', 'pondicherry', 'puducherry'], label: 'Tamil Nadu / Puducherry', state: 'Tamil Nadu', zoneId: 'metro-roi' },
  { aliases: ['visakhapatnam', 'vizag', 'vijayawada', 'tirupati', 'guntur', 'rajahmundry', 'kakinada', 'nellore'], label: 'Andhra Pradesh City', state: 'Andhra Pradesh', zoneId: 'metro-roi' },
  { aliases: ['kochi', 'cochin', 'ernakulam', 'thiruvananthapuram', 'trivandrum', 'kozhikode', 'thrissur', 'kannur', 'kollam'], label: 'Kerala City', state: 'Kerala', zoneId: 'metro-roi' },
  { aliases: ['panaji', 'margao', 'madgaon', 'vasco', 'mapusa'], label: 'Goa', state: 'Goa', zoneId: 'metro-roi' },
  { aliases: ['kolkata', 'calcutta', 'howrah', 'salt lake', 'कोलकाता'], label: 'Kolkata', state: 'West Bengal', zoneId: 'metro-roi' },
  { aliases: ['siliguri', 'durgapur', 'asansol', 'darjeeling', 'kharagpur'], label: 'West Bengal City', state: 'West Bengal', zoneId: 'metro-roi' },
  { aliases: ['bhubaneswar', 'cuttack', 'puri', 'rourkela', 'sambalpur'], label: 'Odisha City', state: 'Odisha', zoneId: 'metro-roi' },
  { aliases: ['patna', 'gaya', 'muzaffarpur', 'bhagalpur', 'darbhanga', 'purnia', 'पटना'], label: 'Patna / Bihar', state: 'Bihar', zoneId: 'metro-roi' },
  { aliases: ['ranchi', 'jamshedpur', 'dhanbad', 'bokaro', 'deoghar'], label: 'Jharkhand City', state: 'Jharkhand', zoneId: 'metro-roi' },
  { aliases: ['chandigarh', 'mohali', 'panchkula', 'ludhiana', 'amritsar', 'jalandhar', 'patiala', 'bathinda'], label: 'Punjab / Chandigarh', state: 'Punjab / Chandigarh', zoneId: 'metro-roi' },
  { aliases: ['ambala', 'panipat', 'karnal', 'hisar', 'rohtak', 'sonipat', 'kurukshetra'], label: 'Haryana City', state: 'Haryana', zoneId: 'metro-roi' },
  { aliases: ['dehradun', 'haridwar', 'rishikesh', 'haldwani', 'nainital', 'roorkee'], label: 'Uttarakhand City', state: 'Uttarakhand', zoneId: 'metro-roi' },
];

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasWord(haystack: string, keyword: string): boolean {
  const cleanKey = keyword.trim().toLowerCase();
  if (!cleanKey) return false;
  // Support Hindi/Devanagari cleanly alongside ASCII boundaries
  if (/[^\x00-\x7F]/.test(cleanKey)) {
    return haystack.includes(cleanKey);
  }
  const re = new RegExp(`(?:^|[^a-z0-9])${escapeRegex(cleanKey)}(?:$|[^a-z0-9])`, 'i');
  return re.test(haystack);
}

function zoneFromPincodePrefix(pin: string): { zoneId: ShippingZoneId; stateHint: string } | null {
  const clean = pin.trim();
  if (!/^[1-8][0-9]{5}$/.test(clean)) return null;
  if (clean.startsWith('452')) return { zoneId: 'indore-local', stateHint: 'Indore, Madhya Pradesh' };

  const p2 = clean.slice(0, 2);
  const p3 = Number(clean.slice(0, 3));

  if (p3 >= 450 && p3 <= 488) return { zoneId: 'mp-nearby', stateHint: 'Madhya Pradesh' };
  if (p3 === 737 || p3 === 744 || p3 === 682 || p2 === '18' || p2 === '19' || p2 === '78' || p2 === '79') {
    return { zoneId: 'remote-ne-hills', stateHint: 'North-East / J&K / Hills / Islands' };
  }
  if (p3 >= 174 && p3 <= 177) {
    return { zoneId: 'remote-ne-hills', stateHint: 'Himachal Pradesh' };
  }
  if (p3 === 403) return { zoneId: 'metro-roi', stateHint: 'Goa' };
  if (p3 === 246 || p3 === 248 || p3 === 249 || p3 === 262 || p3 === 263) {
    return { zoneId: 'metro-roi', stateHint: 'Uttarakhand' };
  }

  const p2Num = Number(p2);
  if (
    p2 === '11' ||
    p3 === 121 ||
    p3 === 122 ||
    (p2Num >= 20 && p2Num <= 28) ||
    (p2Num >= 30 && p2Num <= 34) ||
    (p2Num >= 36 && p2Num <= 39) ||
    (p2Num >= 40 && p2Num <= 44) ||
    p2 === '49'
  ) {
    return { zoneId: 'west-central', stateHint: 'West / Central / NCR States' };
  }

  return { zoneId: 'metro-roi', stateHint: 'Pan-India Express Zone' };
}

function zoneFromStateText(stateText: string): { zoneId: ShippingZoneId; stateName: string } | null {
  const s = stateText.toLowerCase();
  if (!s.trim()) return null;

  if (hasWord(s, 'madhya pradesh') || hasWord(s, 'm.p') || hasWord(s, 'mp') || hasWord(s, 'मध्य प्रदेश')) {
    return { zoneId: 'mp-nearby', stateName: 'Madhya Pradesh' };
  }
  if (
    hasWord(s, 'assam') ||
    hasWord(s, 'meghalaya') ||
    hasWord(s, 'manipur') ||
    hasWord(s, 'nagaland') ||
    hasWord(s, 'tripura') ||
    hasWord(s, 'mizoram') ||
    hasWord(s, 'arunachal') ||
    hasWord(s, 'sikkim') ||
    hasWord(s, 'jammu') ||
    hasWord(s, 'kashmir') ||
    hasWord(s, 'ladakh') ||
    hasWord(s, 'j&k') ||
    hasWord(s, 'andaman') ||
    hasWord(s, 'nicobar') ||
    hasWord(s, 'lakshadweep')
  ) {
    return { zoneId: 'remote-ne-hills', stateName: stateText.trim() };
  }
  if (
    hasWord(s, 'maharashtra') ||
    hasWord(s, 'mh') ||
    hasWord(s, 'gujarat') ||
    hasWord(s, 'gj') ||
    hasWord(s, 'rajasthan') ||
    hasWord(s, 'rj') ||
    hasWord(s, 'chhattisgarh') ||
    hasWord(s, 'cg') ||
    hasWord(s, 'delhi') ||
    hasWord(s, 'uttar pradesh') ||
    hasWord(s, 'u.p') ||
    hasWord(s, 'up')
  ) {
    return { zoneId: 'west-central', stateName: stateText.trim() };
  }
  if (
    hasWord(s, 'karnataka') ||
    hasWord(s, 'telangana') ||
    hasWord(s, 'andhra') ||
    hasWord(s, 'tamil nadu') ||
    hasWord(s, 'kerala') ||
    hasWord(s, 'goa') ||
    hasWord(s, 'west bengal') ||
    hasWord(s, 'odisha') ||
    hasWord(s, 'orissa') ||
    hasWord(s, 'bihar') ||
    hasWord(s, 'jharkhand') ||
    hasWord(s, 'punjab') ||
    hasWord(s, 'haryana') ||
    hasWord(s, 'chandigarh') ||
    hasWord(s, 'uttarakhand') ||
    hasWord(s, 'himachal') ||
    hasWord(s, 'puducherry')
  ) {
    return { zoneId: 'metro-roi', stateName: stateText.trim() };
  }
  return null;
}

export function detectShippingZone(input: ShippingLocationInput): {
  zoneId: ShippingZoneId;
  detectedPlace: string;
  locationKnown: boolean;
  isIndore: boolean;
} {
  const cleanPin = (input.pincode ?? '').trim();
  const cleanCity = (input.city ?? '').trim();
  const cleanState = (input.stateName ?? '').trim();
  const cleanAddress = (input.address ?? '').trim();
  const combined = `${cleanCity} ${cleanState} ${cleanAddress}`.toLowerCase();

  // Check if user also typed a 6-digit pincode inside address/city box
  const inlinePinMatch = combined.match(/\b([1-8][0-9]{5})\b/);
  const effectivePin = /^[1-8][0-9]{5}$/.test(cleanPin) ? cleanPin : inlinePinMatch?.[1] ?? '';

  // 1. Pincode is the gold-standard geography signal when present
  const pinMatch = effectivePin ? zoneFromPincodePrefix(effectivePin) : null;
  if (pinMatch) {
    const placeLabel =
      cleanCity && cleanState
        ? `${cleanCity}, ${cleanState}`
        : cleanCity || cleanState || pinMatch.stateHint;
    return {
      zoneId: pinMatch.zoneId,
      detectedPlace: placeLabel,
      locationKnown: true,
      isIndore: pinMatch.zoneId === 'indore-local',
    };
  }

  // 2. Known city hints across City + Address + State fields
  for (const hint of CITY_HINTS) {
    if (hint.aliases.some((alias) => hasWord(combined, alias))) {
      // Avoid classifying non-MP city that shares a colony name (unless state is MP/blank)
      const stateMatch = zoneFromStateText(cleanState);
      if (hint.zoneId === 'indore-local' && stateMatch && stateMatch.zoneId !== 'mp-nearby') {
        continue;
      }
      const detectedPlace = cleanCity
        ? cleanState
          ? `${cleanCity}, ${cleanState}`
          : `${cleanCity}, ${hint.state}`
        : `${hint.label}, ${hint.state}`;
      return {
        zoneId: hint.zoneId,
        detectedPlace,
        locationKnown: true,
        isIndore: hint.zoneId === 'indore-local',
      };
    }
  }

  // 3. Explicit State match (in stateName OR typed inside address/city field)
  const stateDetected = zoneFromStateText(combined);
  if (stateDetected) {
    const detectedPlace = cleanCity
      ? `${cleanCity}, ${stateDetected.stateName}`
      : stateDetected.stateName;
    return {
      zoneId: stateDetected.zoneId,
      detectedPlace,
      locationKnown: true,
      isIndore: false,
    };
  }

  // 4. Fallback when any free-text city/state is entered but unrecognized
  if (cleanCity.length >= 2 || cleanState.length >= 2) {
    const place = [cleanCity, cleanState].filter(Boolean).join(', ');
    return {
      zoneId: 'metro-roi',
      detectedPlace: place,
      locationKnown: true,
      isIndore: false,
    };
  }

  return {
    zoneId: 'west-central',
    detectedPlace: '',
    locationKnown: false,
    isIndore: false,
  };
}

interface ZoneRateCard {
  halfKg: number;
  oneKg: number;
  twoKg: number;
  fiveKg: number;
  extraPerKg: number;
  eta: Record<ShippingLang, string>;
  label: Record<ShippingLang, string>;
}

const ZONE_RATES: Record<ShippingZoneId, ZoneRateCard> = {
  'indore-local': {
    halfKg: 39,
    oneKg: 49,
    twoKg: 59,
    fiveKg: 79,
    extraPerKg: 20,
    eta: {
      en: 'Same-Day / Next-Day (Indore Van)',
      hi: 'सेम-डे / नेक्स्ट-डे (इंदौर वैन)',
      hinglish: 'Same-Day / Next-Day (Indore Van)',
    },
    label: {
      en: 'Indore City Local Van (452xxx)',
      hi: 'इंदौर लोकल वैन डिलीवरी (452xxx)',
      hinglish: 'Indore City Local Van (452xxx)',
    },
  },
  'mp-nearby': {
    halfKg: 55,
    oneKg: 75,
    twoKg: 99,
    fiveKg: 149,
    extraPerKg: 30,
    eta: {
      en: '1–2 business days (MP Express)',
      hi: '1–2 कार्यदिवस (म.प्र. एक्सप्रेस)',
      hinglish: '1–2 Days (MP Express)',
    },
    label: {
      en: 'Madhya Pradesh Regional Express',
      hi: 'मध्य प्रदेश रीजनल एक्सप्रेस',
      hinglish: 'Madhya Pradesh Express Zone',
    },
  },
  'west-central': {
    halfKg: 69,
    oneKg: 89,
    twoKg: 119,
    fiveKg: 189,
    extraPerKg: 40,
    eta: {
      en: '2–4 business days (Border & NCR Courier)',
      hi: '2–4 कार्यदिवस (निकटवर्ती राज्य व NCR)',
      hinglish: '2–4 Days (MH / GJ / RJ / Delhi NCR)',
    },
    label: {
      en: 'West, Central & Delhi NCR Zone',
      hi: 'पश्चिम, मध्य भारत व दिल्ली NCR ज़ोन',
      hinglish: 'West / Central / Delhi NCR Zone',
    },
  },
  'metro-roi': {
    halfKg: 79,
    oneKg: 109,
    twoKg: 139,
    fiveKg: 219,
    extraPerKg: 45,
    eta: {
      en: '3–5 business days (Pan-India Courier)',
      hi: '3–5 कार्यदिवस (पैन-इंडिया कूरियर)',
      hinglish: '3–5 Days (Pan-India Courier)',
    },
    label: {
      en: 'Pan-India (North, South & East States)',
      hi: 'पैन-इंडिया (दक्षिण, पूर्व व उत्तर राज्य)',
      hinglish: 'Pan-India (South, East & North States)',
    },
  },
  'remote-ne-hills': {
    halfKg: 99,
    oneKg: 139,
    twoKg: 179,
    fiveKg: 269,
    extraPerKg: 55,
    eta: {
      en: '5–7 business days (North-East / J&K / Hills)',
      hi: '5–7 कार्यदिवस (पूर्वोत्तर / जम्मू-कश्मीर / पहाड़ी क्षेत्र)',
      hinglish: '5–7 Days (North-East / J&K / Hills)',
    },
    label: {
      en: 'North-East, J&K & Hill Express Zone',
      hi: 'पूर्वोत्तर, जम्मू-कश्मीर व पहाड़ी ज़ोन',
      hinglish: 'North-East / J&K / Hills Zone',
    },
  },
};

export function computeZoneWeightFee(zoneId: ShippingZoneId, weightGrams: number): {
  fee: number;
  weightSlabLabel: string;
} {
  const card = ZONE_RATES[zoneId];
  const kg = weightGrams / 1000;

  if (kg <= 0.55) {
    return { fee: card.halfKg, weightSlabLabel: 'Up to 500 g' };
  }
  if (kg <= 1.25) {
    return { fee: card.oneKg, weightSlabLabel: 'Up to 1.2 kg' };
  }
  if (kg <= 2.5) {
    return { fee: card.twoKg, weightSlabLabel: '1.3–2.5 kg' };
  }
  if (kg <= 5.5) {
    return { fee: card.fiveKg, weightSlabLabel: '2.5–5.5 kg' };
  }
  const extraKgs = Math.ceil(kg - 5.5);
  return {
    fee: card.fiveKg + extraKgs * card.extraPerKg,
    weightSlabLabel: `${kg.toFixed(1)} kg Parcel`,
  };
}

export function calculateShippingQuote(params: {
  items: ShippingCartEntry[];
  subtotal?: number;
  location?: ShippingLocationInput;
  lang?: ShippingLang;
}): ShippingQuote {
  const lang = params.lang ?? 'en';
  const items = params.items;
  const subtotal =
    params.subtotal ??
    items.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);

  const loc = detectShippingZone(params.location ?? {});
  const weightGrams = estimateCartWeightGrams(items);
  const effectiveGrams = items.length > 0 ? weightGrams : 450;
  const weightKg = Number((effectiveGrams / 1000).toFixed(2));
  const { fee: baseFee, weightSlabLabel } = computeZoneWeightFee(loc.zoneId, effectiveGrams);

  const hasIndoreOnly = items.some((entry) => entry.product.indoreOnly);
  const indoreBlocked = Boolean(hasIndoreOnly && loc.locationKnown && !loc.isIndore);

  const qualifiesFree = subtotal >= FREE_SHIPPING_THRESHOLD;
  const finalShippingFee = items.length === 0 ? 0 : qualifiesFree ? 0 : baseFee;
  const amountForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const savedAmount = items.length > 0 && qualifiesFree ? baseFee : 0;

  const card = ZONE_RATES[loc.zoneId];

  return {
    zoneId: loc.zoneId,
    zoneLabel: card.label[lang],
    detectedPlace: loc.detectedPlace,
    locationKnown: loc.locationKnown,
    isIndore: loc.isIndore,
    indoreBlocked,
    estimatedWeightGrams: effectiveGrams,
    estimatedWeightKg: weightKg,
    weightSlabLabel,
    etaLabel: card.eta[lang],
    baseShippingFee: items.length === 0 ? card.halfKg : baseFee,
    finalShippingFee,
    qualifiesFree,
    amountForFree,
    savedAmount,
    freeThreshold: FREE_SHIPPING_THRESHOLD,
  };
}

export function formatShippingZoneSummary(quote: ShippingQuote, lang: ShippingLang): {
  title: string;
  savingsLine: string;
} {
  const place =
    quote.detectedPlace ||
    (lang === 'hi' ? 'आपका शहर' : lang === 'hinglish' ? 'Aapke Address' : 'your location');

  if (quote.qualifiesFree) {
    if (lang === 'hi') {
      return {
        title: `${place} (${quote.weightSlabLabel}) — ${quote.etaLabel}`,
        savingsLine: `${place} के लिए डिलीवरी चार्ज ₹${quote.baseShippingFee} था — लेकिन ₹${quote.freeThreshold}+ ऑर्डर करने पर यह बिल्कुल मुफ़्त (₹0) हो गया!`,
      };
    }
    if (lang === 'hinglish') {
      return {
        title: `${place} (${quote.weightSlabLabel}) — ${quote.etaLabel}`,
        savingsLine: `${place} ka delivery charge ₹${quote.baseShippingFee} tha — par aapke ₹${quote.freeThreshold}+ order karne par ab yeh FREE (₹0) ho gaya!`,
      };
    }
    return {
      title: `${place} (${quote.weightSlabLabel}) — ${quote.etaLabel}`,
      savingsLine: `Standard delivery for ${place} was ₹${quote.baseShippingFee} — waived to ₹0 FREE on your ₹${quote.freeThreshold}+ order!`,
    };
  }

  if (lang === 'hi') {
    return {
      title: `${place} (${quote.weightSlabLabel}) — ${quote.etaLabel}`,
      savingsLine: `${place} के अनुसार डिलीवरी शुल्क: ₹${quote.baseShippingFee} • ₹${quote.amountForFree} और जोड़ें और ₹${quote.freeThreshold}+ पर पूरे भारत में मुफ़्त डिलीवरी पाएं!`,
    };
  }
  if (lang === 'hinglish') {
    return {
      title: `${place} (${quote.weightSlabLabel}) — ${quote.etaLabel}`,
      savingsLine: `${place} ke hisab se delivery charge: ₹${quote.baseShippingFee} • Sirf ₹${quote.amountForFree} aur add karein aur ₹${quote.freeThreshold}+ par All-India FREE delivery paayein!`,
    };
  }
  return {
    title: `${place} (${quote.weightSlabLabel}) — ${quote.etaLabel}`,
    savingsLine: `Delivery charge for ${place}: ₹${quote.baseShippingFee} • Add ₹${quote.amountForFree} more to get All-India FREE delivery (₹${quote.freeThreshold}+).`,
  };
}
