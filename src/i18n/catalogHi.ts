import type {
  DosageRow,
  PlantCategory,
  PlantTag,
  Product,
  StoreCategory,
  SunlightLevel,
  WaterNeed,
} from '../types';
import type { Language } from './LanguageContext';

export interface PlantHiEntry {
  tagline: string;
  placement: string;
  unit?: string;
}

let extraPlantHiTaglines: Record<string, PlantHiEntry> = {};
const plantHiListeners = new Set<() => void>();
let plantHiPromise: Promise<void> | null = null;

export function registerPlantHiTaglines(entries: Record<string, PlantHiEntry>): void {
  extraPlantHiTaglines = { ...extraPlantHiTaglines, ...entries };
  plantHiListeners.forEach((listener) => listener());
}

export function subscribePlantHiLoaded(listener: () => void): () => void {
  plantHiListeners.add(listener);
  return () => {
    plantHiListeners.delete(listener);
  };
}

export function ensurePlantHiLoaded(): Promise<void> {
  if (!plantHiPromise) {
    plantHiPromise = import('./plantHiData')
      .then(() => undefined)
      .catch((err) => {
        plantHiPromise = null;
        throw err;
      });
  }
  return plantHiPromise;
}

export const PLANT_CATEGORY_HI: Record<PlantCategory, string> = {
  'All Plants': 'सभी पौधे',
  'Sacred & Vastu': 'पवित्र व वास्तु',
  'Kitchen & Spices': 'रसोई व मसाले',
  'Medicinal & Ayurvedic': 'औषधीय व आयुर्वेदिक',
  'Fragrant & Puja Flowers': 'सुगंधित व पूजा फूल',
  'Balcony Blooms': 'बालकनी के फूल',
  'Air-Purifying Indoor': 'हवा शुद्ध करने वाले इनडोर',
  'Fruits & Edibles': 'फल व सब्जियां',
};

export const PLANT_CATEGORY_HINGLISH: Record<PlantCategory, string> = {
  'All Plants': 'Sabhi Paudhe',
  'Sacred & Vastu': 'Shubh & Vastu Plants',
  'Kitchen & Spices': 'Rasoi & Masala Herbs',
  'Medicinal & Ayurvedic': 'Aushadhi & Ayurveda',
  'Fragrant & Puja Flowers': 'Khushboodar & Puja Phool',
  'Balcony Blooms': 'Balcony Flowering',
  'Air-Purifying Indoor': 'Indoor Air-Purifying',
  'Fruits & Edibles': 'Phal & Sabziyaan',
};

export const STORE_CATEGORY_EN: Record<StoreCategory, string> = {
  All: 'All Items',
  'Combo Packs': 'Value Combo Kits',
  'Organic Khaad': 'Organic Compost & Manures',
  'Live Plants': 'Live Indian Plants',
};

export const STORE_CATEGORY_HI: Record<StoreCategory, string> = {
  All: 'सभी उत्पाद',
  'Combo Packs': 'कॉम्बो पैक (बचत किट)',
  'Organic Khaad': 'जैविक खाद',
  'Live Plants': 'जीवित पौधे',
};

export const STORE_CATEGORY_HINGLISH: Record<StoreCategory, string> = {
  All: 'Sabhi Products',
  'Combo Packs': 'Value Combo Packs',
  'Organic Khaad': 'Asli Organic Khaad',
  'Live Plants': 'Live Paudhe',
};

export const SUNLIGHT_HI: Record<SunlightLevel, string> = {
  'Full Sun': 'पूरी धूप',
  'Morning Sun': 'सुबह की धूप',
  'Bright Indirect': 'तेज छनी रोशनी',
  'Low Light': 'कम रोशनी',
};

export const SUNLIGHT_HINGLISH: Record<SunlightLevel, string> = {
  'Full Sun': 'Puri Dhoop',
  'Morning Sun': 'Subah ki Dhoop',
  'Bright Indirect': 'Bright Chhani Roshni',
  'Low Light': 'Kam Roshni',
};

export const WATER_HI: Record<WaterNeed, string> = {
  'Daily Light': 'रोज़ हल्का पानी',
  'Every 2-3 Days': 'हर 2–3 दिन में',
  Weekly: 'साप्ताहिक',
};

export const WATER_HINGLISH: Record<WaterNeed, string> = {
  'Daily Light': 'Roz Halka Paani',
  'Every 2-3 Days': 'Har 2–3 Din me',
  Weekly: 'Hafte me 1 Baar',
};

export const TAG_HI: Record<PlantTag, string> = {
  Vastu: 'वास्तु',
  Medicinal: 'औषधीय',
  Fragrant: 'सुगंधित',
  'Air Purifier': 'वायु शुद्धक',
  Edible: 'खाने योग्य',
  'Pet Safe': 'पालतू-सुरक्षित',
  'Low Care': 'कम देखभाल',
  Flowering: 'फूलदार',
};

export const TAG_HINGLISH: Record<PlantTag, string> = {
  Vastu: 'Shubh Vastu',
  Medicinal: 'Aushadhi',
  Fragrant: 'Khushboo',
  'Air Purifier': 'Clean Air',
  Edible: 'Kitchen Edible',
  'Pet Safe': 'Pet Safe',
  'Low Care': 'Easy Care',
  Flowering: 'Flowering',
};

export const BADGE_EN: Record<string, string> = {
  'Save ₹47 • Free Ship': 'Save ₹47 • Free Ship',
  'Save ₹97 • Free Ship': 'Save ₹97 • Free Ship',
  'Save ₹48 • Kit': 'Save ₹48 • Kit',
  'Save ₹97 • 8 kg': 'Save ₹97 • 8 kg',
  'Open-Pollinated Desi': 'Open-Pollinated Heirloom',
};

export const BADGE_HI: Record<string, string> = {
  'Save ₹47 • Free Ship': '₹47 बचत • फ्री शिप',
  'Save ₹97 • Free Ship': '₹97 बचत • फ्री शिप',
  'Save ₹48 • Kit': '₹48 बचत • किट',
  'Save ₹97 • 8 kg': '₹97 बचत • 8 किग्रा',
  'Pan-India Coco-Plug': 'पैन-इंडिया कोको-प्लग',
  'Indore Same-Day': 'इंदौर सेम-डे',
  'Clinic Bestseller': 'क्लिनिक बेस्टसेलर',
  'High Bloom Formula': 'अधिक फूल फॉर्मूला',
  'Zero-Soil Balcony Kit': 'बिना मिट्टी बालकनी किट',
  '1500+ PPM Azadirachtin': '1500+ PPM अज़ादिरेक्टिन',
  'Root & Fruiting Aid': 'जड़ व फल पोषण',
  'Low-EC Washed Fiber': 'लो-EC धुला कोकोपीट',
  'Terrace Value Pack': 'छत बचत बल्क पैक',
  'Cold-Pressed Soil Shield': 'कोल्ड-प्रेस्ड जड़ सुरक्षा',
  'High-Bloom Mustard Cake': 'अधिक फूल सरसों खली',
  'Horticultural MgSO₄': 'बागवानी मैग्नीशियम क्रिस्टल',
  'Pot & Terrace Ant Shield': 'गमला व छत चींटी सुरक्षा',
  'Open-Pollinated Desi': 'शुद्ध देसी बीज',
  'Clean Clinic Cuts': 'साफ प्रूनिंग कट',
};

export const BADGE_HINGLISH: Record<string, string> = {
  'Save ₹47 • Free Ship': '₹47 Bachat • Free Ship',
  'Save ₹97 • Free Ship': '₹97 Bachat • Free Ship',
  'Save ₹48 • Kit': '₹48 Bachat • Kit',
  'Save ₹97 • 8 kg': '₹97 Bachat • 8 kg',
  'Pan-India Coco-Plug': 'Pan-India Coco-Plug',
  'Indore Same-Day': 'Indore Same-Day',
  'Clinic Bestseller': 'Clinic Bestseller',
  'High Bloom Formula': 'Zyada Phool Formula',
  'Zero-Soil Balcony Kit': 'Zero-Mitti Balcony Kit',
  '1500+ PPM Azadirachtin': '1500+ PPM Pure Neem',
  'Root & Fruiting Aid': 'Jadon & Phal Booster',
  'Low-EC Washed Fiber': 'Sahi Salt-Free Coco Peat',
  'Terrace Value Pack': 'Terrace Value Pack',
  'Cold-Pressed Soil Shield': 'Cold-Pressed Jad Shield',
  'High-Bloom Mustard Cake': 'Heavy Phool Sarso Khali',
  'Horticultural MgSO₄': 'Green Leaf MgSO4 Crystals',
  'Pot & Terrace Ant Shield': 'Gamla Chiti Shield',
  'Open-Pollinated Desi': 'Pure Desi Beej',
  'Clean Clinic Cuts': 'Saaf Pruning Cut',
};

export function getStoreCategoryLabel(category: StoreCategory, lang: Language): string {
  if (lang === 'hi') return STORE_CATEGORY_HI[category];
  if (lang === 'hinglish') return STORE_CATEGORY_HINGLISH[category];
  return STORE_CATEGORY_EN[category];
}

export function getPlantCategoryLabel(category: PlantCategory, lang: Language): string {
  if (lang === 'hi') return PLANT_CATEGORY_HI[category];
  if (lang === 'hinglish') return PLANT_CATEGORY_HINGLISH[category];
  return category;
}

export function getSunlightLabel(level: SunlightLevel, lang: Language): string {
  if (lang === 'hi') return SUNLIGHT_HI[level];
  if (lang === 'hinglish') return SUNLIGHT_HINGLISH[level];
  return level;
}

export function getTagLabel(tag: PlantTag, lang: Language): string {
  if (lang === 'hi') return TAG_HI[tag];
  if (lang === 'hinglish') return TAG_HINGLISH[tag];
  return tag;
}

interface ApothecaryHiEntry {
  name: string;
  shortName: string;
  unit: string;
  tagline: string;
  description: string;
  ingredients: string[];
  dosageGuide: DosageRow[];
  bestTime: string;
}

export const APOTHECARY_HI: Record<string, ApothecaryHiEntry> = {
  'vermicompost-neem-blend': {
    name: 'माली इंडिया शुद्ध वर्मीकम्पोस्ट (1 किग्रा पैक)',
    shortName: 'शुद्ध वर्मीकम्पोस्ट (1 किग्रा)',
    unit: '1 किग्रा सील्ड पैक',
    tagline: 'बिना कचरे और बिना काले रंग की मिलावट वाला शुद्ध केंचुआ खाद',
    description:
      'छना हुआ, बिना बदबू का शुद्ध काला केंचुआ खाद (Eisenia fetida वर्मीकम्पोस्ट) जो प्राकृतिक NPK, ह्यूमिक एसिड व मिट्टी के लाभकारी सूक्ष्मजीवों से भरपूर है। तुलसी, इनडोर पौधों, गुलाब और छत की सब्जियों के लिए श्रेष्ठ।',
    ingredients: [
      '100% धूप में पका शुद्ध देसी गोबर केंचुआ वर्मीकम्पोस्ट (Eisenia fetida)',
      'प्राकृतिक ह्यूमिक एसिड, नाइट्रोजन, फॉस्फोरस, पोटाश व सूक्ष्म जीव',
      'शून्य यूरिया, शून्य डीएपी, शून्य चारकोल रंग और शून्य कचरा मिलावट',
    ],
    dosageGuide: [
      { plantType: '6–8 इंच इनडोर व पत्तेदार गमले', dosage: '100 ग्राम (लगभग 2 मुट्ठी) ऊपरी 1" मिट्टी में', frequency: 'हर 25 दिन में' },
      { plantType: '10–14 इंच फूल व सब्जी गमले', dosage: '200–250 ग्राम गमले के किनारे मिट्टी में', frequency: 'हर 20 दिन में' },
      { plantType: 'नया पॉटिंग मिक्स तैयार करना', dosage: '30% वर्मीकम्पोस्ट + 50% बगीचा मिट्टी + 20% कोकोपीट', frequency: 'रिपॉटिंग के समय' },
    ],
    bestTime: 'सुबह जल्दी या शाम को हल्की गुड़ाई के बाद डालकर पानी दें।',
  },
  'cold-pressed-neem-oil': {
    name: 'कोल्ड-प्रेस्ड शुद्ध नीम तेल कॉन्सन्ट्रेट (250 मिली)',
    shortName: 'कोल्ड-प्रेस्ड नीम तेल (250 मिली)',
    unit: '250 मिली एम्बर ग्लास बोतल',
    tagline: 'मिलीबग, एफिड्स, सफेद मक्खी व सफेद फंगस के लिए शुद्ध औषधीय स्प्रे',
    description:
      'कच्ची घानी विधि से निकाला गया शुद्ध नीम तेल जिसमें सक्रिय अज़ादिरेक्टिन सुरक्षित रहता है। तुलसी, गुड़हल, कड़ी पत्ता और इनडोर पौधों से कीट चक्र को प्राकृतिक रूप से तोड़ता है।',
    ingredients: [
      '100% शुद्ध कोल्ड-प्रेस्ड नीम बीज तेल (Azadirachta indica)',
      'प्राकृतिक रीठा इमल्सीफायर साथ में शामिल',
    ],
    dosageGuide: [
      { plantType: 'बचाव के लिए पत्तियों पर स्प्रे', dosage: '3 मिली नीम तेल + 2 मिली प्राकृतिक साबुन 1 लीटर पानी में', frequency: 'हर 14 दिन में 1 बार' },
      { plantType: 'सक्रिय मिलीबग / सफेद फंगस हमला', dosage: '5 मिली नीम तेल + 3 मिली इमल्सीफायर 1 लीटर गुनगुने पानी में', frequency: 'हर 5 दिन (3 चक्र)' },
      { plantType: 'मिट्टी के छोटे कीड़ों हेतु', dosage: '5 मिली प्रति 1 लीटर पानी मिट्टी की सतह पर दें', frequency: 'हर 21 दिन में' },
    ],
    bestTime: 'केवल सूर्यास्त के बाद (शाम 6 बजे+) स्प्रे करें ताकि धूप से पत्तियां न जलें।',
  },
  'bone-meal-wood-ash': {
    name: 'माली इंडिया स्टीम्ड जैविक बोन मील (1 किग्रा पैक)',
    shortName: 'जैविक बोन मील (1 किग्रा)',
    unit: '1 किग्रा सील्ड पैक',
    tagline: 'मजबूत जड़ों, गुलाब, नींबू व बल्ब फूलों के लिए धीमा फॉस्फोरस व कैल्शियम पोषण',
    description:
      'स्टीम-स्टरलाइज्ड और कम गंध वाला शुद्ध जैविक बोन मील जो प्राकृतिक फॉस्फोरस (P) और कैल्शियम (Ca) देता है। नई जड़ें मजबूत बनाता है और नींबू, टमाटर, गुलाब व अडेनियम में फूल/फल टिकने में मदद करता है।',
    ingredients: [
      '100% स्टीम-स्टरलाइज्ड शुद्ध जैविक बोन मील दाने',
      'प्राकृतिक धीमा फॉस्फोरस (~15–20% P₂O₅) व कैल्शियम स्रोत',
    ],
    dosageGuide: [
      { plantType: 'गुलाब, बल्ब व फूल गमले (6–12")', dosage: '1.5–2 चम्मच 1" मिट्टी में दबाएं', frequency: 'हर 40–45 दिन में' },
      { plantType: 'नींबू व बड़े फलदार ड्रम', dosage: '60–80 ग्राम जड़ क्षेत्र के किनारे मिलाएं', frequency: 'हर 45 दिन में' },
      { plantType: 'रिपॉटिंग व नया पौधा लगाते समय', dosage: '2 चम्मच (30 ग्राम) निचली मिट्टी में मिलाएं', frequency: 'रोपाई के समय' },
    ],
    bestTime: 'ऊपरी 1" मिट्टी के नीचे दबाकर हल्का पानी दें; पालतू जानवरों की पहुंच से दूर बंद रखें।',
  },
  'neem-khali-1kg': {
    name: 'माली इंडिया कोल्ड-प्रेस्ड शुद्ध नीम खली (1 किग्रा पैक)',
    shortName: 'शुद्ध नीम खली (1 किग्रा)',
    unit: '1 किग्रा सील्ड पैक',
    tagline: 'जड़ों के कीड़े, फंगस नट्स, दीमक व रूट रॉट रोकने वाली असली नीम खली',
    description:
      'ताजी नीम निंबोली (Azadirachta indica) से कोल्ड-प्रेस तेल निकालने के बाद बची शुद्ध पोषक खली। जड़ों की गांठ (नेमाटोड), फंगस मक्खी और दीमक को प्राकृतिक रूप से रोकती है तथा मिट्टी को धीमा जैविक नाइट्रोजन देती है।',
    ingredients: [
      '100% शुद्ध कोल्ड-प्रेस्ड नीम बीज खली (Azadirachta indica)',
      'प्राकृतिक अज़ादिरेक्टिन से भरपूर • शून्य लकड़ी बुरादा या रेत मिलावट',
    ],
    dosageGuide: [
      { plantType: '6–10 इंच इनडोर व बालकनी गमले', dosage: '1–2 चम्मच (25 ग्राम) ऊपरी मिट्टी में मिलाएं', frequency: 'हर 30 दिन में' },
      { plantType: '12–16 इंच गुलाब, गुड़हल व सब्जी', dosage: '40–50 ग्राम गमले के किनारे मिलाएं', frequency: 'हर 25 दिन में' },
      { plantType: 'नया पॉटिंग मिक्स सुरक्षा', dosage: 'प्रति 5 किग्रा मिट्टी में 100 ग्राम नीम खली मिलाएं', frequency: 'पौधा लगाने से पहले' },
    ],
    bestTime: 'सुबह या शाम नम मिट्टी में मिलाएं; प्राकृतिक नीम गंध शुद्धता की पहचान है और 2 दिन में शांत हो जाती है।',
  },
  'sarso-khali-1kg': {
    name: 'माली इंडिया शुद्ध सरसों खली — मस्टर्ड केक (1 किग्रा पैक)',
    shortName: 'शुद्ध सरसों खली (1 किग्रा)',
    unit: '1 किग्रा सील्ड पैक',
    tagline: 'गुलाब, गुड़हल, मोगरा और सर्दियों के फूलों में भारी कलियों व फूलों का पावरहाउस',
    description:
      'कच्ची घानी सरसों से निकाली गई शुद्ध सरसों खली (प्राकृतिक 4-1-1 NPK व सूक्ष्म पोषक)। 48 घंटे की तरल खाद चाय (Liquid Fertilizer Tea) बनाकर देने पर रुके हुए फूलदार पौधे, सब्जियां और मोगरा-गुलाब तेजी से कलियों से भर जाते हैं।',
    ingredients: [
      '100% शुद्ध कोल्ड-प्रेस्ड सरसों दाना खली (Brassica oilcake flakes)',
      'प्राकृतिक नाइट्रोजन, फॉस्फोरस, पोटाश व सल्फर से भरपूर • शून्य यूरिया',
    ],
    dosageGuide: [
      { plantType: '48-घंटे लिक्विड खाद (सर्वश्रेष्ठ विधि)', dosage: '100 ग्राम 1 लीटर पानी में 2–3 दिन भिगोएं; 1 कप घोल को 5 कप सादे पानी में मिलाकर दें', frequency: 'हर 15–20 दिन में' },
      { plantType: 'सर्दियों में सूखी खाद (अक्टू–मार्च)', dosage: '1 चम्मच पाउडर गमले के किनारे 1" गहराई में मिलाएं', frequency: 'महीने में 1 बार' },
    ],
    bestTime: 'सावधान: बिना 1:5 पतला किए गाढ़ा घोल या मई-जून की तेज गर्मी में अधिक मात्रा न दें। केवल नम मिट्टी में सुबह दें।',
  },
  'epsom-salt-1kg': {
    name: 'माली इंडिया गार्डन एप्सम सॉल्ट — MgSO₄ क्रिस्टल (1 किग्रा पैक)',
    shortName: 'गार्डन एप्सम सॉल्ट (1 किग्रा)',
    unit: '1 किग्रा सील्ड पैक',
    tagline: 'पीली पड़ती पत्तियों को हरा करने और रिपॉटिंग शॉक रोकने वाला शुद्ध मैग्नीशियम सल्फेट',
    description:
      'बागवानी ग्रेड शुद्ध मैग्नीशियम सल्फेट (MgSO₄·7H₂O) क्रिस्टल जो पानी में तुरंत घुलते हैं। पत्तियों की शिराओं के बीच पीलापन दूर करता है, क्लोरोफिल बढ़ाता है और गुलाब, मिर्च, नींबू व टमाटर में अधिक चमक व फूल लाता है।',
    ingredients: [
      '100% जल-घुलनशील बागवानी एप्सम सॉल्ट (MgSO₄·7H₂O)',
      'नोट: केवल पौधों व बागवानी के उपयोग हेतु (खाने के लिए नहीं)',
    ],
    dosageGuide: [
      { plantType: 'पत्तियों पर स्प्रे (सबसे तेज असर)', dosage: '1 चम्मच (5 ग्राम) 1 लीटर पानी में घोलकर शाम को स्प्रे करें', frequency: 'हर 20–30 दिन में' },
      { plantType: 'रिपॉटिंग के बाद जड़ उपचार', dosage: '1 बड़ा चम्मच (15 ग्राम) 2 लीटर पानी में घोलकर जड़ों में दें', frequency: 'रिपॉटिंग समय / मासिक' },
      { plantType: 'गुलाब, मिर्च व टमाटर गमला', dosage: '1 चम्मच किनारे पर छिड़क कर पूरा पानी दें', frequency: 'महीने में 1 बार' },
    ],
    bestTime: 'केवल सूर्यास्त के बाद स्प्रे करें (तेज धूप में नहीं); नमी से बचाने हेतु पैक कसकर बंद रखें।',
  },
  'chiti-powder-1kg': {
    name: 'माली इंडिया गार्डन चींटी पाउडर — गमला व मिट्टी सुरक्षा (1 किग्रा पैक)',
    shortName: 'गार्डन चींटी पाउडर (1 किग्रा)',
    unit: '1 किग्रा सील्ड पैक',
    tagline: 'गमलों के किनारे, बालकनी व छत पर चींटियों और मिलीबग फैलाने वाले कीड़ों से बचाव',
    description:
      'घरेलू गमलों, ग्रो-बैग किनारों, बालकनी रेलिंग और छत की दीवारों के आसपास लाल-काली चींटियों के बिल और उनके द्वारा पौधों पर चढ़ाए जाने वाले मिलीबग/एफिड्स के रास्ते रोकने के लिए उपयोगी। केवल गमले व बाहरी मिट्टी क्षेत्र में उपयोग हेतु।',
    ingredients: [
      'बारीक गार्डन चींटी व क्रॉलर नियंत्रण पाउडर (1 किग्रा पैक)',
      'सुरक्षा चेतावनी: केवल गमलों के किनारे व बाहरी बागवानी हेतु — बच्चों, पालतू पशुओं व खाद्य सामग्री से दूर रखें',
    ],
    dosageGuide: [
      { plantType: 'गमले का घेरा व बालकनी पगडंडी', dosage: 'गमले की तली/किनारे व दीवार की दरार पर पतली सुरक्षा रेखा छिड़कें', frequency: 'बारिश या धुलाई के बाद दोबारा' },
      { plantType: 'मिट्टी किनारे चींटी बिल पर', dosage: 'बाहरी गमले के किनारे सक्रिय बिल पर 1–2 चम्मच हल्का छिड़काव', frequency: 'आवश्यकतानुसार' },
    ],
    bestTime: 'सूखे समय में उपयोग करें; लगाने के बाद हाथ साबुन से अच्छी तरह धोएं और बच्चों व पालतू जानवरों को दूर रखें।',
  },
  'coco-peat-1kg-brick': {
    name: 'माली इंडिया धुला हुआ लो-ईसी कोकोपीट ब्रिक (1 किग्रा -> ~15 लीटर)',
    shortName: 'धुला कोकोपीट ब्रिक (1 किग्रा)',
    unit: '1 किग्रा ईंट (12–15 लीटर फैलाव)',
    tagline: 'पानी में 15–20 मिनट भिगोने पर फूलकर ~15 लीटर (~5 किग्रा) हल्का व भुरभुरा कोकोपीट बनता है',
    description:
      'तीन बार सादे पानी से धुला लो-ईसी (< 0.5 mS/cm) कोकोपीट ब्रिक जो जड़ों को नमक के नुकसान से बचाता है। बिल्कुल सही सुना आपने: सूखी 1 किग्रा ईंट को टब या बाल्टी में 4.5–5 लीटर पानी के साथ 15–20 मिनट रखने पर यह फूलकर 12–15 लीटर हल्का, हवादार कोकोपीट बन जाता है (5–6 मध्यम गमलों के लिए पर्याप्त)।',
    ingredients: [
      '100% शुद्ध व धुला हुआ लो-ईसी नारियल छिलका फाइबर (Cocos nucifera)',
      'बीज और इनडोर जड़ों के लिए नमक-रहित संतुलित pH 5.8–6.5',
      'शून्य रेत, शून्य केमिकल बाइंडर व बिना फफूंद बीजाणु',
    ],
    dosageGuide: [
      { plantType: 'चरण 1: पानी में फुलाना', dosage: '1 किग्रा ब्रिक को 20 लीटर बाल्टी में रखकर 4.5–5 लीटर पानी डालें', frequency: '15–20 मिनट भिगोएं व हाथ से भुरभुरा करें' },
      { plantType: 'बालकनी पॉटिंग मिक्स', dosage: '30% फूला कोकोपीट + 40% बगीचे की मिट्टी + 30% वर्मीकम्पोस्ट', frequency: 'नए गमले / रिपॉटिंग समय' },
      { plantType: 'बीज अंकुरण व नर्सरी ट्रे', dosage: '50% कोकोपीट + 50% छना वर्मीकम्पोस्ट (फालतू पानी निचोड़कर)', frequency: 'प्रति बुवाई ट्रे' },
    ],
    bestTime: 'हमेशा उपयोग से पहले पानी में फुलाकर अतिरिक्त टपकता पानी निचोड़ें और फिर मिट्टी-खाद में मिलाएं।',
  },
  'coco-peat-5kg-block': {
    name: 'माली इंडिया छत बल्क कोकोपीट ब्लॉक (5 किग्रा -> ~75 लीटर)',
    shortName: 'छत कोकोपीट ब्लॉक (5 किग्रा)',
    unit: '5 किग्रा बड़ा ब्लॉक (70–75 लीटर फैलाव)',
    tagline: 'छत बगीचे के लिए 5 किग्रा ब्लॉक: 22–25 लीटर पानी में 20–30 मिनट भिगोने पर ~75 लीटर कोकोपीट तैयार',
    description:
      'छत और बड़ी बालकनी के लिए वजन कम रखने वाला शुद्ध जैविक माध्यम। इस 5 किग्रा सूखे ब्लॉक को बड़े टब में 22–25 लीटर पानी में 20–30 मिनट भिगोने पर यह 5 गुना से अधिक फूलकर 70–75 लीटर (~22–25 किग्रा) नर्म कोकोपीट देता है—लगभग 25–30 आठ-इंच गमलों के लिए काफी! गर्मियों की तेज धूप में मिट्टी को सूखने से बचाता है।',
    ingredients: [
      '100% धूप में सुखाया धुला लो-ईसी (< 0.5 mS/cm) कोको कॉयर ब्लॉक (5 किग्रा)',
      'हवा के छेद खुले रखते हुए अपने सूखे वजन से 8× तक नमी रोकने की क्षमता',
      '100% जैविक, दीमक-प्रतिरोधी व पूरी तरह गंधहीन फाइबर',
    ],
    dosageGuide: [
      { plantType: 'चरण 1: पूरा ब्लॉक फुलाना', dosage: 'बड़े टब/ड्रम में 5 किग्रा ब्लॉक पर 22–25 लीटर साफ पानी डालें', frequency: '20–30 मिनट बाद मसलकर मिलाएं' },
      { plantType: 'छत के सब्जी व फल ड्रम', dosage: '35% कोकोपीट + 35% मिट्टी + 30% वर्मीकम्पोस्ट व नीम खली', frequency: 'नया ड्रम / ग्रो-बैग लगाते समय' },
      { plantType: 'तेज गर्मी मल्चिंग परत', dosage: 'गमले की ऊपरी मिट्टी पर 1" गीला कोकोपीट बिछाएं ताकि जड़ें ठंडी रहें', frequency: 'अप्रैल–जून लू बचाव हेतु' },
    ],
    bestTime: 'यदि एक साथ पूरा उपयोग न करना हो तो खुरपी से आवश्यक टुकड़ा तोड़कर उतना ही हिस्सा पानी में भिगोएं।',
  },
  'combo-money-plant-indoor': {
    name: 'मनी प्लांट व इनडोर पौधे बचाव कॉम्बो (4-इन-1 किट)',
    shortName: 'इनडोर व मनी प्लांट किट (4 पैक)',
    unit: '4 पैक (~3.9 किग्रा)',
    tagline: 'पीली पत्ती, मिलीबग व फंगस के लिए 4-स्टेप किट: नीम ऑयल + वर्मीकम्पोस्ट + नीम खली + एप्सम सॉल्ट (₹746 → ₹699 + फ्री डिलीवरी)',
    description: 'मनी प्लांट, तुलसी, जेड, स्पाइडर प्लांट और इनडोर पौधों के लिए संपूर्ण जैविक पैक। इसमें हमारे 4 असली उत्पाद ₹47 की सीधी छूट के साथ आते हैं और ऑर्डर करते ही ₹699+ पर पूरे भारत में मुफ़्त डिलीवरी अनलॉक होती है।',
    ingredients: [
      'कोल्ड-प्रेस्ड शुद्ध नीम ऑयल 250 मि.ली. + रीठा (₹249 मूल्य) — मिलीबग व कीड़ों से तुरंत बचाव',
      'शुद्ध देसी वर्मीकम्पोस्ट 1 किग्रा (₹149 मूल्य) — गंधहीन, बिना शहर कचरा वाली केचुआ खाद',
      'कोल्ड-प्रेस्ड शुद्ध नीम खली 1 किग्रा (₹149 मूल्य) — गमले की जड़ व फंगस मक्खी से रक्षा',
      'गार्डन एप्सम सॉल्ट 1 किग्रा (₹199 मूल्य) — पीली पड़ती पत्तियों को तुरंत गहरा हरा करे',
      'अलग-अलग कुल मूल्य: ₹746 → कॉम्बो कीमत: ₹699 (₹47 बचत + ऑल-इंडिया मुफ़्त डिलीवरी!)',
    ],
    dosageGuide: [
      { plantType: 'चरण 1: मासिक पोषण', dosage: 'गमले की ऊपरी 2" मिट्टी में 100 ग्राम वर्मीकम्पोस्ट + 2 चम्मच नीम खली मिलाएं', frequency: 'हर 20 दिन में' },
      { plantType: 'चरण 2: हरी चमकदार पत्तियां', dosage: '1 लीटर पानी में 1 छोटा चम्मच एप्सम सॉल्ट घोलकर मिट्टी में डालें या शाम को छिड़कें', frequency: 'हर 15 दिन में' },
      { plantType: 'चरण 3: कीट व मिलीबग कवच', dosage: '1 लीटर पानी में 5 मि.ली. नीम ऑयल + 2 मि.ली. रीठा घोलकर शाम 6 PM के बाद स्प्रे करें', frequency: 'हर 10–14 दिन (शाम)' },
    ],
    bestTime: 'पूरी तरह गंधहीन इनडोर व बालकनी पैक (10–12 गमलों के लिए 3+ महीने पर्याप्त) — पूरे भारत में मुफ़्त डिलीवरी सहित।',
  },
  'combo-gulab-gudhal-bloom': {
    name: 'गुलाब, गुड़हल व मोगरा भरपूर फूल कॉम्बो (4 किग्रा किट)',
    shortName: 'भरपूर फूल बूस्टर किट (4 किग्रा)',
    unit: '4 × 1 किग्रा (4 किग्रा)',
    tagline: 'कली गिरना रोकें और बड़े फूल पाएं: सरसों खली + बोन मील + एप्सम सॉल्ट + वर्मीकम्पोस्ट (₹846 → ₹749 + फ्री डिलीवरी)',
    description: 'यदि आपके गुलाब, गुड़हल, मोगरा, अपराजिता या नींबू में सिर्फ पत्ते आ रहे हैं या कलियां गिर रही हैं, तो यह 4 किग्रा कॉम्बो अचूक जैविक उपाय है। ₹97 की सबसे बड़ी बचत और पूरे भारत में ₹0 डिलीवरी चार्ज।',
    ingredients: [
      'शुद्ध कोल्ड-प्रेस्ड सरसों खली 1 किग्रा (₹249 मूल्य) — 48 घंटे लिक्विड चाय हेतु 4-1-1 एनपीके बूस्टर',
      'स्टीम्ड ऑर्गेनिक बोन मील 1 किग्रा (₹249 मूल्य) — मजबूत जड़ों व कलियों को टिकाने वाला फॉस्फोरस + कैल्शियम',
      'गार्डन एप्सम सॉल्ट 1 किग्रा (₹199 मूल्य) — बड़े आकार व चटक रंग के फूलों के लिए MgSO₄',
      'शुद्ध वर्मीकम्पोस्ट 1 किग्रा (₹149 मूल्य) — जड़ों तक पोषण पहुंचाने वाली जीवाणु खाद',
      'अलग-अलग कुल मूल्य: ₹846 → कॉम्बो कीमत: ₹749 (₹97 की महाबचत + ऑल-इंडिया मुफ़्त डिलीवरी!)',
    ],
    dosageGuide: [
      { plantType: 'सरसों लिक्विड फूल चाय', dosage: '1 लीटर पानी में 50 ग्राम सरसों खली 48 घंटे भिगोएं; 1:5 पानी मिलाकर जड़ों में दें', frequency: 'हर 15 दिन में' },
      { plantType: 'बोन मील कली सुरक्षा', dosage: 'हल्की गुड़ाई के बाद 2 चम्मच बोन मील + 1 मुट्ठी वर्मीकम्पोस्ट गमले में मिलाएं', frequency: 'महीने में 1 बार' },
      { plantType: 'एप्सम फूल चमक स्प्रे', dosage: 'कली दिखने पर शाम को 1 चम्मच/लीटर एप्सम सॉल्ट पानी से पत्तियों पर हल्का स्प्रे करें', frequency: 'हर 15 दिन में' },
    ],
    bestTime: 'सुबह या शाम 5 PM के बाद नम मिट्टी में दें; तेज मई-जून गर्मी में सरसों पानी की मात्रा आधी रखें।',
  },
  'combo-pest-ant-shield': {
    name: 'चींटी, मिलीबग व फंगस बचाव कॉम्बो (3-पैक सुरक्षा कवच)',
    shortName: 'चींटी व मिलीबग रेस्क्यू किट (3 पैक)',
    unit: '2 × 1 किग्रा + 250 मि.ली.',
    tagline: 'सफेद मिलीबग, लाल-काली चींटी और जड़ फंगस का एक साथ सफाया: नीम ऑयल + नीम खली + चींटी पाउडर (₹547 → ₹499)',
    description: 'चींटियां ही पौधों पर सफेद मिलीबग फैलाती हैं—सिर्फ स्प्रे करने से कीड़े वापस आ जाते हैं। यह 3-पैक किट गमले की बाहरी रिंग पर चींटी रोकती है, पत्तियों से मिलीबग साफ करती है और मिट्टी के कीड़ों को खत्म करती है।',
    ingredients: [
      'कोल्ड-प्रेस्ड नीम ऑयल 250 मि.ली. + रीठा (₹249 मूल्य) — चिपचिपे सफेद मिलीबग व माहू तुरंत हटाए',
      'शुद्ध कोल्ड-प्रेस्ड नीम खली 1 किग्रा (₹149 मूल्य) — मिट्टी के दीमक, निमेटोड व फंगस मक्खी रोके',
      'गार्डन चींटी पाउडर 1 किग्रा (₹149 मूल्य) — गमले के बाहर सूखी रिंग बनाकर चींटी रास्ता बंद करे (बाहरी उपयोग हेतु)',
      'अलग-अलग कुल मूल्य: ₹547 → कॉम्बो कीमत: ₹499 (₹48 बचत • ₹200+ और जोड़ते ही फ्री डिलीवरी!)',
    ],
    dosageGuide: [
      { plantType: 'चरण 1: चींटी रास्ता रोकें', dosage: 'केवल गमले के बाहरी घेरे और बालकनी दीवार किनारे चींटी पाउडर की सूखी लकीर बनाएं', frequency: 'धुलने पर दोबारा लगाएं' },
      { plantType: 'चरण 2: मिलीबग व कीड़े साफ', dosage: '1 लीटर हल्के गुनगुने पानी में 5 मि.ली. नीम ऑयल + 2 मि.ली. रीठा घोलकर शाम को छिड़कें', frequency: 'दिन 1, 5 और 12 (शाम 6 PM+)' },
      { plantType: 'चरण 3: मिट्टी सुरक्षा कवच', dosage: 'गमले की ऊपरी 2" मिट्टी में 1–2 बड़े चम्मच नीम खली मिलाएं', frequency: 'हर 20–25 दिन में' },
    ],
    bestTime: 'नीम ऑयल स्प्रे हमेशा सूर्यास्त (6 PM+) के बाद ही करें; चींटी पाउडर बच्चों व पालतू जानवरों से दूर सूखे किनारे पर रखें।',
  },
  'combo-terrace-potting-pro': {
    name: 'छत बगीचा 8 किग्रा प्रो पॉटिंग मिक्स कॉम्बो (5 किग्रा ब्लॉक + 3 किग्रा खाद)',
    shortName: 'छत 8 किग्रा पॉटिंग मिक्स कॉम्बो',
    unit: '8 किग्रा (75L + 3 किग्रा)',
    tagline: '25–30 छत गमलों व ग्रो-बैग का पूरा सेटअप: 5 किग्रा कोकोपीट ब्लॉक (75L) + वर्मीकम्पोस्ट + नीम खली + बोन मील (₹946 → ₹849)',
    description: 'नया छत बगीचा लगाने या एक साथ दर्जनों गमले/ग्रो-बैग तैयार करने के लिए सबसे किफायती प्रो पैक। 5 किग्रा कोकोपीट ब्लॉक 22–25 लीटर पानी में फूलकर ~75 लीटर हल्का बेस बनाता है, जिसके साथ असली वर्मीकम्पोस्ट, नीम खली और बोन मील मिलता है।',
    ingredients: [
      'छत बल्क कोकोपीट ब्लॉक 5 किग्रा (₹399 मूल्य) — धुला Low-EC ब्लॉक जो फूलकर ~75 लीटर बनता है',
      'शुद्ध वर्मीकम्पोस्ट 1 किग्रा (₹149 मूल्य) — नए पौधों के लिए जीवाणु युक्त जैविक आधार खाद',
      'कोल्ड-प्रेस्ड नीम खली 1 किग्रा (₹149 मूल्य) — नई मिट्टी में जड़ गलन व फंगस से बचाव',
      'स्टीम्ड ऑर्गेनिक बोन मील 1 किग्रा (₹249 मूल्य) — सब्जियों व फूलों में मजबूत जड़ विकास',
      'अलग-अलग कुल मूल्य: ₹946 → कॉम्बो कीमत: ₹849 (₹97 की महाबचत + ऑल-इंडिया मुफ़्त डिलीवरी!)',
    ],
    dosageGuide: [
      { plantType: 'चरण 1: ब्लॉक फुलाएं', dosage: 'बड़े टब में 5 किग्रा कोकोपीट पर 22–25 लीटर साफ पानी डालकर 25 मिनट भिगोएं (~75L बनेगा)', frequency: 'मिट्टी बनाने से पहले' },
      { plantType: 'चरण 2: 25–30 गमलों का मिक्स', dosage: '35% फूला कोकोपीट + 35% बगीचे की मिट्टी + 30% वर्मीकम्पोस्ट में नीम खली व बोन मील मिलाएं', frequency: 'नए गमले / ग्रो-बैग समय' },
      { plantType: 'चरण 3: गर्मी जड़ ठंडक परत', dosage: 'तेज गर्मी (अप्रैल–जून) में गमले के ऊपर 1" गीला कोकोपीट बिछाकर नमी रोकें', frequency: 'लू से बचाव हेतु' },
    ],
    bestTime: 'भिगोने के बाद अतिरिक्त पानी हल्का निचोड़कर मिलाएं; एक साथ पूरा न बनाना हो तो खुरपी से आवश्यक टुकड़ा तोड़कर भिगोएं।',
  },
};

export const PLANT_HI_TAGLINES: Record<string, PlantHiEntry> = {
  'rama-tulsi': { tagline: 'भारतीय आंगन व दैनिक हर्बल काढ़े के लिए सुगंधित पवित्र हरी रामा तुलसी', placement: 'आंगन / पूर्व बालकनी', unit: '5" मिट्टी गमला / कोको-प्लग' },
  'lucky-bamboo-glass-bowl': { tagline: 'सफेद नदी कंकड़ व आरओ पानी में तैयार 3-लेयर शुभ लकी बैंबू अरेंजमेंट', placement: 'लिविंग रूम / स्टडी डेस्क', unit: '6.5" कांच बाउल + कंकड़' },
  'meethi-neem-kadi-patta': { tagline: 'दैनिक रसोई तड़के के लिए गहरी जड़ों वाला सुगंधित देसी ड्वार्फ कड़ी पत्ता', placement: 'धूप बालकनी / छत', unit: '5" गमला / डीप रूट पैक' },
  'brahma-kamal-night-blooming': { tagline: 'भारतीय बालकनी व छत पर रात को खिलने वाला पवित्र ऑर्किड-कैक्टस ब्रह्म कमल', placement: 'छांवदार बालकनी / छत कोना', unit: '5" जड़युक्त कटिंग / कोको-प्लग' },
  'laxmi-kamal-succulent': { tagline: 'धनतेरस, दिवाली व वास्तु डेस्क के लिए कमल-आकार का शुभ लक्ष्मी कमल सक्युलेंट', placement: 'पूर्व खिड़की / पूजा कोना', unit: '4" कमल रोज़ेट कप' },
};

const APOTHECARY_EN: Record<
  string,
  Partial<ApothecaryHiEntry> & { secondaryName?: string }
> = {
  'vermicompost-neem-blend': {
    name: 'Mali India Pure Vermicompost (1 kg Pouch)',
    shortName: 'Pure Vermicompost (1 kg)',
    secondaryName: '100% Pure Cow-Manure Earthworm Humus',
    tagline: 'Fine-sieved, odour-free pure earthworm castings with zero black dye or city sludge',
  },
  'cold-pressed-neem-oil': {
    name: 'Cold-Pressed Pure Neem Oil Concentrate (250 ml)',
    shortName: 'Cold-Pressed Neem Oil (250 ml)',
    secondaryName: '1500+ PPM Azadirachtin + Soapnut Emulsifier',
    tagline: 'Pure cold-pressed botanical spray for mealybugs, aphids, whiteflies & mildew',
  },
  'bone-meal-wood-ash': {
    name: 'Mali India Steamed Organic Bone Meal (1 kg Pouch)',
    shortName: 'Organic Bone Meal (1 kg)',
    secondaryName: 'Slow-Release Phosphorus & Calcium Root Tonic',
    tagline: 'Sterilized organic phosphorus & calcium boost for sturdy roots, lemons, roses & bulbs',
  },
  'neem-khali-1kg': {
    name: 'Mali India Pure Cold-Pressed Neem Khali (1 kg Pouch)',
    shortName: 'Pure Neem Khali (1 kg)',
    secondaryName: 'Neem Seed Kernel Cake • Root Pest & Fungus Shield',
    tagline: 'Cold-pressed neem kernel cake deterring fungus gnats, nematodes & soil-borne rot naturally',
  },
  'sarso-khali-1kg': {
    name: 'Mali India Pure Sarso Khali — Mustard Cake (1 kg Pouch)',
    shortName: 'Pure Sarso Khali (1 kg)',
    secondaryName: '4-1-1 Cold-Pressed Mustard Oilcake • Flowering Booster',
    tagline: 'Rich cold-pressed mustard seed flakes for 48-hr liquid tea blooms on roses & hibiscus',
  },
  'epsom-salt-1kg': {
    name: 'Mali India Garden Epsom Salt — MgSO₄ Crystals (1 kg Pouch)',
    shortName: 'Garden Epsom Salt (1 kg)',
    secondaryName: 'Soluble Horticultural Magnesium Sulfate Crystals',
    tagline: 'Fixes leaf yellowing, amplifies green foliage & prevents post-repotting transplant shock',
  },
  'chiti-powder-1kg': {
    name: 'Mali India Garden Chiti Powder — Ant Shield (1 kg Pouch)',
    shortName: 'Garden Chiti Powder (1 kg)',
    secondaryName: 'Pot Rim & Terrace Crawler Barrier • External Use Only',
    tagline: 'Effective balcony & pot-rim barrier stopping soil ants & ant-farmed mealybug trails',
  },
  'coco-peat-1kg-brick': {
    name: 'Mali India Washed Low-EC Coco Peat Brick (1 kg -> 15 L Expand)',
    shortName: 'Washed Coco Peat Brick (1 kg)',
    secondaryName: 'Triple Salt-Washed • Expands 5x+ in Water',
    tagline: 'Soak 1 kg dry brick in 5 L water for 15–20 mins to yield ~15 L (~5 kg) airy potting medium',
  },
  'coco-peat-5kg-block': {
    name: 'Mali India Terrace Bulk Coco Peat Block (5 kg -> 75 L Expand)',
    shortName: 'Terrace Coco Peat Block (5 kg)',
    secondaryName: 'Triple Salt-Washed • Expands to ~75 L Media',
    tagline: 'Soak 5 kg compressed coir block in 22–25 L water for 20–30 mins to fill ~25–30 balcony pots',
  },
  'combo-money-plant-indoor': {
    name: 'Money Plant, Tulsi & Indoor Leaf Revival Combo (4-in-1 Kit)',
    shortName: 'Indoor & Money Plant Revival Kit (4 Packs)',
    secondaryName: 'MRP ₹746 → Save ₹47',
    tagline: '4-step indoor revival: Neem Oil 250 ml + Vermicompost 1 kg + Neem Khali 1 kg + Epsom Salt 1 kg',
  },
  'combo-gulab-gudhal-bloom': {
    name: 'Gulab, Gudhal & Mogra Heavy Flowering Combo (4 kg Kit)',
    shortName: 'Heavy Flowering Booster Kit (4 kg)',
    secondaryName: 'MRP ₹846 → Save ₹97',
    tagline: 'Pro rose & hibiscus bloom stack: Mustard Cake + Bone Meal + Epsom Salt + Vermicompost (4 kg)',
  },
  'combo-pest-ant-shield': {
    name: 'Chiti, Mealybug & Root Fungus Rescue Combo (3-Pack Shield)',
    shortName: 'Pest, Ant & Mealybug Rescue Kit',
    secondaryName: 'MRP ₹547 → Save ₹48',
    tagline: 'Break the ant-to-mealybug cycle fast: Cold-Pressed Neem Oil 250 ml + Neem Cake 1 kg + Ant Shield 1 kg',
  },
  'combo-terrace-potting-pro': {
    name: 'Terrace Garden 8 kg Pro Potting Mix Combo (5 kg Block + 3 kg Inputs)',
    shortName: 'Terrace 8 kg Pro Potting Mix Kit',
    secondaryName: 'MRP ₹946 → Save ₹97',
    tagline: 'Fill 25–30 balcony grow-bags: 5 kg Low-EC Coco Peat (75 L) + Vermicompost + Neem Cake + Bone Meal',
  },
};

const APOTHECARY_HINGLISH: Record<
  string,
  Partial<ApothecaryHiEntry> & { secondaryName?: string }
> = {
  'vermicompost-neem-blend': {
    name: 'Mali India Pure Vermicompost (1 kg Pouch)',
    shortName: 'Pure Vermicompost (1 kg)',
    secondaryName: 'शुद्ध वर्मीकम्पोस्ट • Zero Kachra Guarantee',
    tagline: 'Bina kachra, bina charcoal kaale rang wali 100% asli desi gobar kechua khaad',
    bestTime: 'Subah ya shaam halka gudai karke mitti me milayein aur paani dein.',
  },
  'cold-pressed-neem-oil': {
    name: 'Cold-Pressed Pure Neem Oil (250 ml + Reetha Liquid)',
    shortName: 'Pure Cold-Pressed Neem Oil (250 ml)',
    secondaryName: 'कच्ची घानी नीम ऑयल • Mealybug Shield',
    tagline: 'Safed mealybugs, chepa (aphids) & white fungus hatane ka asli kachchi ghani upay',
    bestTime: 'Hamesha shaam 6 PM ke baad (suraj dhalne par) spray karein.',
  },
  'bone-meal-wood-ash': {
    name: 'Mali India Organic Bone Meal (1 kg Pouch)',
    shortName: 'Organic Bone Meal (1 kg)',
    secondaryName: 'स्टीम्ड बोन मील • Jadon & Phal Tonic',
    tagline: 'Gulab, Nimbu, Adenium aur sabziyon me gahri jadein aur strong flowering ke liye',
  },
  'neem-khali-1kg': {
    name: 'Mali India Pure Cold-Pressed Neem Khali (1 kg Pouch)',
    shortName: 'Pure Neem Khali (1 kg)',
    secondaryName: 'नीम खली • Jad Ke Keede & Fungus Guard',
    tagline: 'Asli kachchi ghani neem khali jo fungus gnats, keedon & root rot ko natural rokti hai',
    bestTime: 'Subah ya shaam mitti me milayein; 48 ghante me natural smell shant ho jaati hai.',
  },
  'sarso-khali-1kg': {
    name: 'Mali India Pure Sarso Khali — Mustard Cake (1 kg Pouch)',
    shortName: 'Pure Sarso Khali (1 kg)',
    secondaryName: 'शुद्ध सरसों खली • Bharpur Kaliyan & Phool',
    tagline: 'Gulab, Gudhal, Mogra aur winter blooms me explosive phoolon ke liye pure mustard cake',
    bestTime: '48-hr bhigokar hamesha 1:5 paani me patla karke hi dein; tezz garmi me kam dalein.',
  },
  'epsom-salt-1kg': {
    name: 'Mali India Garden Epsom Salt Crystals (1 kg Pouch)',
    shortName: 'Garden Epsom Salt (1 kg)',
    secondaryName: 'एप्सम सॉल्ट • Peeli Patti & Repot Shock Fix',
    tagline: 'Peeli padti pattiyon ko dubara hara-bhara karne aur repotting stress mitane ke liye',
    bestTime: 'Shaam suraj dhalne par 1 tsp/L spray karein; khane me bilkul use na karein.',
  },
  'chiti-powder-1kg': {
    name: 'Mali India Garden Chiti Powder — Ant Shield (1 kg Pouch)',
    shortName: 'Garden Chiti Powder (1 kg)',
    secondaryName: 'चींटी पाउडर • Pot Rim & Balcony Trail Guard',
    tagline: 'Gamle, balcony aur terrace par laal-kaali chiti aur mealybug-farming ants se turant bachav',
    bestTime: 'Sookhi jagah par gamla ghera banakar dalein; bachon aur pets se door rakhein.',
  },
  'coco-peat-1kg-brick': {
    name: 'Mali India Low-EC Washed Coco Peat Brick (1 kg -> ~15 L Banta Hai)',
    shortName: 'Washed Coco Peat Brick (1 kg)',
    secondaryName: 'कोकोपीट 1 किग्रा • Paani Me Phoolkar 5x+ Hota Hai',
    tagline: 'Sahi suna aapne! 1 kg brick ko 5L paani me 15–20 min rakhne par 12–15 litre (~5 kg) fluffy cocopeat banta hai',
    bestTime: 'Pehle tub me 5 L paani daalkar 15–20 min bhigoyein, haath se phodkar mitti/vermicompost me milayein.',
  },
  'coco-peat-5kg-block': {
    name: 'Mali India Terrace Value Coco Peat Block (5 kg -> ~75 L Banta Hai)',
    shortName: 'Terrace Coco Peat Block (5 kg)',
    secondaryName: 'कोकोपीट 5 किग्रा बल्क • 25–30 Gamlon Ke Liye',
    tagline: '5 kg dry block ko 22–25L paani me 20–30 min bhigone par ~70–75 litre (~25 kg) light potting mix banta hai',
    bestTime: 'Bade tub me 22–25 L paani daalkar 20–30 min bhigoyein ya zarurat jitna tukda tod kar bhigoyein.',
  },
  'combo-money-plant-indoor': {
    name: 'Money Plant & Indoor Revival Combo (4-in-1 Kit)',
    shortName: 'Indoor & Money Plant Kit (4 Packs)',
    secondaryName: 'MRP ₹746 → ₹47 Bachat',
    tagline: 'Peeli patti, mealybug aur gnats ka complete 4-step upay: Neem Oil + Vermicompost + Neem Khali + Epsom Salt',
    bestTime: '100% odor-free indoor aur balcony combo — order karte hi ₹699+ FREE delivery unlock!',
  },
  'combo-gulab-gudhal-bloom': {
    name: 'Gulab, Gudhal & Mogra Heavy Flowering Kit (4 kg)',
    shortName: 'Heavy Flowering Combo Kit (4 kg)',
    secondaryName: 'MRP ₹846 → ₹97 Bachat',
    tagline: 'Kali girna band aur bharpur phool: Sarso Khali + Bone Meal + Epsom Salt + Vermicompost (4 kg)',
    bestTime: 'Subah ya shaam halka gudai karke dalein — sabse badi ₹97 bachat + FREE delivery!',
  },
  'combo-pest-ant-shield': {
    name: 'Chiti, Mealybug & Fungus Shield Combo (3 Packs)',
    shortName: 'Pest, Ant & Mealybug Shield Kit',
    secondaryName: 'MRP ₹547 → ₹48 Bachat',
    tagline: 'Mealybug failane wali chiti, leaf pests aur mitti ke fungus ka pakka ilaj: Neem Oil + Neem Khali + Chiti Powder',
    bestTime: 'Neem Oil shaam 6 PM+ me spray karein aur Chiti Powder gamle ke bahar sookhe rim par dalein.',
  },
  'combo-terrace-potting-pro': {
    name: 'Terrace Garden 8 kg Mega Potting Kit (5 kg Block + 3 kg Khaad)',
    shortName: 'Terrace 8 kg Mega Potting Kit',
    secondaryName: 'MRP ₹946 → ₹97 Bachat',
    tagline: '25–30 terrace gamlon ke liye best value: 5 kg Coco Peat (75L) + Vermicompost + Neem Khali + Bone Meal',
    bestTime: 'Bade tub me 22–25L paani me cocopeat bhigokar mitti aur khaad ke saath milayein — FREE delivery!',
  },
};

const PLANT_PURE_EN_NAME: Record<string, string> = {
  'meethi-neem-kadi-patta': 'Curry Leaf Plant (Dwarf Grafted)',
  'genda-puja-marigold': 'Heritage Marigold Duo (Orange & Yellow)',
  'desi-pudina-pot': 'Aromatic Spearmint / Pahadi Mint',
  'ajwain-oregano-leaf': 'Indian Borage / Carom Herb (Container Pot)',
  'lemongrass-gavati-chaha': 'Fragrant Tea Lemongrass Clump',
  'long-coriander-culantro': 'Perennial Long Coriander (Culantro)',
  'meethi-tulsi-stevia': 'Sweet Leaf Stevia (Natural Sugar Plant)',
  'living-ginger-adrak': 'Sprouted Living Ginger Rhizome',
  'haldi-turmeric-pot': 'Organic Culinary Turmeric Plant',
  'elaichi-cardamom-indore': 'Shade Green Cardamom Sapling',
  'tej-patta-bayleaf': 'Indian Bay Leaf Tree Sapling',
  'desi-oregano-pot': 'Mediterranean Balcony Oregano',
  'marua-sweet-basil': 'Fragrant Sweet Basil (Sabja Foliage)',
  'lahsun-patta-chives': 'Perennial Garlic Chives Clump',
  'aloe-vera-ghritkumari': 'Thick-Gel Aloe Vera (Barbadensis)',
  'sadabahar-vinca-desi': 'Hard-Sun Rose Periwinkle Duo',
  'desi-neem-sapling': 'Sacred Neem Tree Sapling',
  'shankhpushpi-creeper': 'Morning Glory Ayurvedic Creeper',
  'mulethi-licorice-sapling': 'Sweet Root Licorice Sapling',
  'bhringraj-pot': 'Eclipta Prostrata Herbal Foliage',
  'desi-pink-gulab': 'Heritage Fragrant Pink Damask Rose',
  'kashmiri-red-gulab': 'Velvet Crimson Grafted Garden Rose',
  'red-panchmukhi-gudhal': 'Crimson Single-Petal Hibiscus',
  'yellow-peach-gudhal': 'Golden-Peach Double Hibiscus',
  'raat-ki-rani': 'Night-Blooming Fragrant Jasmine',
  'single-chandni': 'Star Pinwheel Jasmine Shrub',
  'double-tagar-chandni': 'Double Crape Jasmine Bush',
  'pink-kaner-oleander': 'Blush Hardy Flowering Oleander',
  'ixora-red-rukmini': 'Crimson Jungle Flame Ixora',
  'dianthus-sweet-william': 'Ruffled Carnation Pink Cluster',
  'guldaudi-chrysanthemum': 'Golden Autumn Pom-Pom Mum',
  'kagzi-nimbu-grafted': 'Thin-Skin All-Season Key Lime',
  'seedless-nimbu': 'Seedless Juicy Lime (Grafted)',
  'bhagwa-anar-dwarf': 'Dwarf Pomegranate (Heavy Fruiting)',
  'allahabad-amrud-indore': 'White Flesh Guava (Air-Layered)',
  'kalipatti-chiku-indore': 'Sweet Sapota / Chikoo (Grafted)',
  'karonda-bush': 'Ruby Carissa Sour-Cherry Bush',
  'kamrakh-starfruit-indore': 'Sweet Starfruit Tree (Grafted)',
  'desi-hari-mirch-pot': 'Hot Heirloom Bird-Eye Chilli Plant',
  'kitchen-baingan-pot': 'Heavy-Fruiting Purple Brinjal Plant',
  'thuja-morpankhi-vastu': 'Golden Thuja Orientalis (Entrance Vastu Pair)',
  'yellow-english-gulab': 'Sunbeam Yellow Grafted Garden Rose',
  'white-iceberg-gulab': 'Snow White Iceberg Floribunda Rose',
  'button-mini-gulab': 'Miniature Crimson Button Rose',
  'mini-sunflower-pot': 'Dwarf Patio Sunflower (Pollinator Bloom)',
  'table-kamini-bonsai': 'Dwarf Boxwood Foliage Bonsai',
  'mango-amrapali-indore': 'Amrapali Dwarf Container Mango (Indore)',
  'dragon-fruit-cuttings': 'Red-Flesh Dragon Fruit (Roof Cactus)',
  'brahma-kamal-night-blooming': 'Brahma Kamal Night-Blooming Cactus',
  'laxmi-kamal-succulent': 'Laxmi Kamal Lotus Rosette Succulent',
  'vishnu-kamal-succulent': 'Vishnu Kamal Silver-Green Succulent',
  'divya-kamal-trio-combo': 'Sacred Kamal Trio (Brahma, Laxmi & Vishnu)',
  'dwarf-bowl-lotus-tuber': 'Miniature Sacred Bowl Lotus Rhizome',
  'tropical-water-lily-kumudini': 'Day-Blooming Dwarf Water Lily Rhizome',
  'kadam-cadamba-sapling': 'Sacred Kadamba Courtyard Tree Sapling',
  'gandharaj-gardenia-fragrant': 'Cape Jasmine (Fragrant Gardenia Bush)',
  'kunda-star-jasmine': 'Winter Star Jasmine Fragrant Shrub',
  'juhi-autumn-jasmine': 'Sweet Indian Juhi Jasmine Climber',
  'red-champa-plumeria': 'Crimson Red Frangipani Tree (Plumeria)',
  'nag-champa-pudica': 'Evergreen White Bridal Frangipani',
  'bakul-maulshree-tree': 'Sacred Sweet Bakul Courtyard Tree',
  'double-blue-aparajita': 'Double-Petal Blue Butterfly Pea Vine',
  'black-velvet-gulab': 'Deep Burgundy Black Velvet Grafted Rose',
  'parda-bel-curtain-creeper': 'Emerald Balcony Privacy Curtain Vine',
  'kalanchoe-flaming-katy': 'Kalanchoe Flaming Katy Succulent Bloomer',
  'rubber-plant-tineke': 'Variegated Ficus Tineke Rubber Plant',
  'curly-spider-plant-bonnie': 'Curly Variegated Bonnie Spider Plant',
  'njoy-pothos-variegated': 'N’Joy Variegated Compact Pothos',
  'rain-lily-zephyranthes': 'Pink Monsoon Fairy Rain Lily Bulbs',
  'canna-lily-dwarf-red': 'Dwarf Crimson Canna Tropical Lily',
  'taiwan-pink-guava-grafted': 'Taiwan Pink Flesh Grafted Dwarf Guava',
  'sitaphal-nmk1-grafted': 'NMK-1 Golden Grafted Custard Apple',
  'baramasi-mitha-santra': 'All-Season Sweet Container Orange',
};

export interface LocalizedProductView {
  displayName: string;
  secondaryName?: string;
  unit: string;
  categoryLabel: string;
  badge: string;
  sunlight?: string;
  water?: string;
  placement?: string;
  tags?: string[];
  tagline: string;
  description: string;
  ingredients: string[];
  dosageGuide: DosageRow[];
  bestTime: string;
}

export function localizeProduct(product: Product, lang: Language): LocalizedProductView {
  if (lang === 'en') {
    const enApoth = APOTHECARY_EN[product.id];
    const cleanShort = PLANT_PURE_EN_NAME[product.id] ?? product.shortName;
    const enDisplay = enApoth?.shortName ?? cleanShort;
    const cleanSecondary =
      enApoth?.secondaryName ??
      product.botanicalName ??
      (product.placement ? product.placement : undefined);

    const enDosageGuide = product.dosageGuide.map((row) => ({
      ...row,
      plantType: row.plantType
        .replace(/Gudhal \/ Hibiscus/g, 'Hibiscus')
        .replace(/Gulab & Mogra/g, 'Rose & Arabian Jasmine')
        .replace(/Nimbu/g, 'Citrus & Lime'),
      dosage: row.dosage
        .replace(/Neem Khali/g, 'Neem Cake')
        .replace(/Desi /g, 'Heirloom ')
        .replace(/Meethi Neem/g, 'Curry Leaf'),
    }));

    return {
      displayName: enDisplay,
      secondaryName: cleanSecondary,
      unit: enApoth?.unit ?? product.unit.replace(/Desi /g, 'Heirloom '),
      categoryLabel: product.plantCategory
        ? product.plantCategory
        : getStoreCategoryLabel(product.category, 'en'),
      badge: BADGE_EN[product.badge] ?? product.badge,
      sunlight: product.sunlight,
      water: product.water,
      placement: product.placement,
      tags: product.tags,
      tagline:
        enApoth?.tagline ??
        product.tagline
          .replace(/gudai/gi, 'gentle soil loosening')
          .replace(/tadka/gi, 'daily culinary seasoning')
          .replace(/gulkand/gi, 'rose preserve')
          .replace(/desi/gi, 'heritage Indian'),
      description:
        enApoth?.description ??
        product.description
          .replace(/Neem Khali/g, 'Neem Cake')
          .replace(/neem khali/g, 'neem cake')
          .replace(/Sarson Khali/g, 'Mustard Cake')
          .replace(/lakdi ki rakh/g, 'hardwood ash')
          .replace(/Gudhal/g, 'Hibiscus')
          .replace(/Gulab/g, 'Rose')
          .replace(/Mogra/g, 'Jasmine')
          .replace(/Desi/g, 'Heirloom')
          .replace(/desi/g, 'heirloom')
          .replace(/gudai/g, 'topsoil aeration')
          .replace(/Meethi Neem/g, 'Curry Leaf'),
      ingredients: product.ingredients.map((item) =>
        item
          .replace(/Neem Khali/g, 'Neem Cake')
          .replace(/Sarson Khali/g, 'Mustard Cake')
          .replace(/Desi /g, 'Heirloom ')
          .replace(/Meethi /g, '')
      ),
      dosageGuide: enDosageGuide,
      bestTime:
        enApoth?.bestTime ??
        product.bestTime.replace(/gudai/gi, 'light topsoil loosening'),
    };
  }

  if (lang === 'hinglish') {
    const hingApoth = APOTHECARY_HINGLISH[product.id];
    if (hingApoth) {
      return {
        displayName: hingApoth.shortName ?? product.shortName,
        secondaryName: hingApoth.secondaryName ?? product.hindiName,
        unit: hingApoth.unit ?? product.unit,
        categoryLabel: getStoreCategoryLabel(product.category, 'hinglish'),
        badge: BADGE_HINGLISH[product.badge] ?? product.badge,
        tagline: hingApoth.tagline ?? product.tagline,
        description: product.description,
        ingredients: product.ingredients,
        dosageGuide: product.dosageGuide,
        bestTime: hingApoth.bestTime ?? product.bestTime,
      };
    }

    const sunH = product.sunlight ? SUNLIGHT_HINGLISH[product.sunlight] : undefined;
    const waterH = product.water ? WATER_HINGLISH[product.water] : undefined;
    const isBowl = product.id === 'lucky-bamboo-glass-bowl';

    return {
      displayName: product.shortName,
      secondaryName: product.hindiName ?? product.botanicalName,
      unit: product.unit,
      categoryLabel: product.plantCategory
        ? getPlantCategoryLabel(product.plantCategory, 'hinglish')
        : getStoreCategoryLabel(product.category, 'hinglish'),
      badge: BADGE_HINGLISH[product.badge] ?? product.badge,
      sunlight: sunH,
      water: waterH,
      placement: product.placement,
      tags: product.tags?.map((t) => TAG_HINGLISH[t]),
      tagline: product.tagline,
      description: isBowl
        ? 'Indore me RO water se ready hamara signature 3-Tier Lucky Bamboo Glass Bowl — safed nadi ke kankad, borosilicate bowl aur red ribbon ke saath. Ghar ya office desk ke liye best Vastu plant.'
        : `${product.tagline}. Mali India Indore nursery me bina kisi chemical ya artificial hormone ke organic tareeke se taiyar aur safe coco-peat packing me bheja jaata hai.`,
      ingredients: product.ingredients,
      dosageGuide: isBowl
        ? product.dosageGuide
        : [
            {
              plantType: 'Dhoop & Jagah',
              dosage: `${sunH ?? ''} • Best spot: ${product.placement ?? ''}`,
              frequency: 'Hafte me ek baar gamla ghumayein',
            },
            {
              plantType: 'Paani Dene Ka Niyam',
              dosage:
                product.water === 'Daily Light'
                  ? 'Subah halka paani dein, paani jama na hone dein'
                  : product.water === 'Every 2-3 Days'
                    ? 'Upar ki 1.5 inch mitti sookhe tabhi ache se paani dein'
                    : 'Upar ki 2–3 inch mitti sookhne par hi paani dein',
              frequency: waterH ?? '',
            },
            {
              plantType: `Organic Poshan (${product.shortName})`,
              dosage: '100 g Asli Vermicompost + Neem Khali + har 15 din me shaam ko Neem spray',
              frequency: 'Har 20–25 din me',
            },
          ],
      bestTime: product.indoreOnly
        ? 'Indore (452xxx) — Vijay Nagar, Palasia, Saket & Bypass par clinic van se Same-Day / Next-Day delivery.'
        : 'Ventilated Coco-Plug sleeve me pure India me 3–5 din me safe courier delivery.',
    };
  }

  const apoth = APOTHECARY_HI[product.id];
  if (apoth) {
    return {
      displayName: apoth.name,
      secondaryName: product.shortName,
      unit: apoth.unit,
      categoryLabel: STORE_CATEGORY_HI[product.category],
      badge: BADGE_HI[product.badge] ?? product.badge,
      tagline: apoth.tagline,
      description: apoth.description,
      ingredients: apoth.ingredients,
      dosageGuide: apoth.dosageGuide,
      bestTime: apoth.bestTime,
    };
  }

  const hiPlant = extraPlantHiTaglines[product.id] ?? PLANT_HI_TAGLINES[product.id];
  const sunLabel = product.sunlight ? SUNLIGHT_HI[product.sunlight] : undefined;
  const waterLabel = product.water ? WATER_HI[product.water] : undefined;
  const placementLabel = hiPlant?.placement ?? product.placement;
  const isBowl = product.id === 'lucky-bamboo-glass-bowl';

  const waterInstructionHi =
    product.water === 'Daily Light'
      ? 'सुबह हल्का पानी दें ताकि मिट्टी नम रहे, पानी जमा न हो'
      : product.water === 'Every 2-3 Days'
        ? 'ऊपरी 1.5 इंच मिट्टी सूखने पर अच्छी तरह पानी दें'
        : 'पानी देने से पहले ऊपरी 2–3 इंच मिट्टी पूरी तरह सूखने दें';

  return {
    displayName: product.hindiName ?? product.shortName,
    secondaryName: product.shortName,
    unit: hiPlant?.unit ?? product.unit,
    categoryLabel: product.plantCategory
      ? PLANT_CATEGORY_HI[product.plantCategory]
      : STORE_CATEGORY_HI[product.category],
    badge: BADGE_HI[product.badge] ?? product.badge,
    sunlight: sunLabel,
    water: waterLabel,
    placement: placementLabel,
    tags: product.tags?.map((t) => TAG_HI[t]),
    tagline: hiPlant?.tagline ?? product.tagline,
    description: isBowl
      ? 'इंदौर में आरओ पानी से तैयार हमारा सिग्नेचर इनडोर लकी बैंबू अरेंजमेंट ताकि पत्तियों के सिरे भूरे न हों। इसमें मोटा बोरोसिलिकेट ग्लास बाउल, सफेद नदी कंकड़ और देखभाल कार्ड शामिल है।'
      : `${hiPlant?.tagline ?? product.tagline}। माली इंडिया की इंदौर नर्सरी में बिना सिंथेटिक हार्मोन के जैविक रूप से तैयार और सुरक्षित कोको-मॉस पैक में भेजा जाता है।`,
    ingredients: isBowl
      ? [
          '19-डंठल 3-लेयर स्वस्थ Dracaena sanderiana (इंदौर में अनुकूलित)',
          'क्रिस्टल-क्लियर गोल बोरोसिलिकेट कांच का बाउल (6.5 इंच)',
          'धुले हुए प्राकृतिक सफेद नदी कंकड़ + क्रिमसन सिल्क रिबन',
        ]
      : [
          `नर्सरी में तैयार स्वस्थ ${product.hindiName ?? product.shortName} (${product.botanicalName ?? ''})`,
          '100% रसायन-मुक्त वर्मीकम्पोस्ट + नीम खली मिट्टी मिश्रण में पोषित',
          'प्रिंटेड मौसमी देखभाल व पानी गाइड कार्ड साथ में',
        ],
    dosageGuide: isBowl
      ? [
          { plantType: 'पानी की गहराई नियम', dosage: 'कंकड़ों के ऊपर केवल 1 इंच आरओ / फिल्टर पानी रखें', frequency: 'हर 4–5 दिन में टॉप-अप' },
          { plantType: 'बाउल की सफाई', dosage: 'कंकड़ व बाउल सादे पानी से धोएं (साबुन न लगाएं)', frequency: 'हर 10–14 दिन में' },
          { plantType: 'रोशनी का स्थान', dosage: 'तेज छनी इनडोर रोशनी; सीधी दोपहर की धूप से बचाएं', frequency: 'साप्ताहिक बाउल घुमाएं' },
        ]
      : [
          { plantType: 'धूप व स्थान', dosage: `${sunLabel ?? ''} • उपयुक्त स्थान: ${placementLabel ?? ''}`, frequency: 'साप्ताहिक गमला घुमाएं' },
          { plantType: 'पानी देने की विधि', dosage: waterInstructionHi, frequency: waterLabel ?? '' },
          { plantType: `जैविक पोषण (${product.hindiName ?? product.shortName})`, dosage: '100 ग्राम वर्मीकम्पोस्ट + नीम खली और हर 15 दिन में शाम को नीम स्प्रे', frequency: 'हर 20–25 दिन में' },
        ],
    bestTime: product.indoreOnly
      ? 'विजय नगर, पलासिया, साकेत, बायपास व इंदौर (452xxx) में सीधे हमारे क्लिनिक वैन से ताजी डिलीवरी।'
      : 'हवादार कोको-प्लग स्लीव में पूरे भारत में 3–5 दिन में डिलीवरी और इंदौर में सेम-डे सेवा।',
  };
}
