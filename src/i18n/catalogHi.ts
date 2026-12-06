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
  'Organic Khaad': 'Organic Compost & Manures',
  'Desi Seeds & Microgreens': 'Heirloom Seeds & Microgreens',
  'Live Plants': 'Live Indian Plants',
  'Tools & Pots': 'Garden Tools & Pots',
};

export const STORE_CATEGORY_HI: Record<StoreCategory, string> = {
  All: 'सभी उत्पाद',
  'Organic Khaad': 'जैविक खाद',
  'Desi Seeds & Microgreens': 'देसी बीज व माइक्रोग्रीन्स',
  'Live Plants': 'जीवित पौधे',
  'Tools & Pots': 'औज़ार व गमले',
};

export const STORE_CATEGORY_HINGLISH: Record<StoreCategory, string> = {
  All: 'Sabhi Products',
  'Organic Khaad': 'Asli Organic Khaad',
  'Desi Seeds & Microgreens': 'Desi Beej & Microgreens',
  'Live Plants': 'Live Paudhe',
  'Tools & Pots': 'Garden Tools & Gamle',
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
  'Open-Pollinated Desi': 'Open-Pollinated Heirloom',
};

export const BADGE_HI: Record<string, string> = {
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
  'microgreens-starter-kit': {
    name: 'बालकनी माइक्रोग्रीन्स स्टार्टर किट (कोकोपीट + देसी बीज + स्प्रे बोतल)',
    shortName: 'बालकनी माइक्रोग्रीन्स स्टार्टर किट',
    unit: '6-फसल कम्प्लीट बॉक्स',
    tagline: 'मेथी, राई, मूली व मूंग के ताजे बिना-कीटनाशक माइक्रोग्रीन्स 7–9 दिनों में उगाएं',
    description:
      'भारतीय अपार्टमेंट की खिड़की और बालकनी के लिए तैयार। इसमें धुला हुआ लो-ईसी कोकोपीट, 2 रि-यूजेबल ट्रे, फाइन मिस्ट स्प्रे बोतल और 4 देसी अनट्रीटेड बीज पैक शामिल हैं।',
    ingredients: [
      '4 शुद्ध देसी बीज पैक: मेथी, राई, मूली, हरी मूंग',
      '2 लो-ईसी धुले कोकोपीट ब्लॉक (कुल 650 ग्राम)',
      '2 रि-यूजेबल ड्रेनेज ग्रोइंग ट्रे',
      '1 फाइन-मिस्ट 500 मिली स्प्रे बोतल + 7-दिन गाइड कार्ड',
    ],
    dosageGuide: [
      { plantType: 'दिन 1: ट्रे तैयारी', dosage: '1 कोकोपीट ब्लॉक 1.2 लीटर पानी में फुलाकर 1.5 सेमी फैलाएं', frequency: 'प्रति बैच' },
      { plantType: 'दिन 1–3: ब्लैकआउट अंकुरण', dosage: 'अंकुर 2 सेमी होने तक सुबह-शाम हल्का स्प्रे करें', frequency: 'दिन में 2 बार' },
      { plantType: 'दिन 4–8: कटाई समय', dosage: 'छनी धूप में रखें और जड़ के ऊपर से काटें', frequency: '7–9 दिन में कटाई' },
    ],
    bestTime: 'शाम के समय बुवाई करें ताकि रात भर नमी बनी रहे।',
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
      { plantType: 'बीज अंकुरण व माइक्रोग्रीन्स', dosage: '50% कोकोपीट + 50% छना वर्मीकम्पोस्ट (फालतू पानी निचोड़कर)', frequency: 'प्रति बुवाई ट्रे' },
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
};

export const PLANT_HI_TAGLINES: Record<string, { tagline: string; placement: string; unit?: string }> = {
  'rama-tulsi': { tagline: 'भारतीय आंगन व दैनिक हर्बल काढ़े के लिए सुगंधित पवित्र हरी रामा तुलसी', placement: 'आंगन / पूर्व बालकनी', unit: '5" मिट्टी गमला / कोको-प्लग' },
  'krishna-tulsi': { tagline: 'रोग-प्रतिरोधक क्षमता व प्रातः पूजा हेतु बैंगनी आभा वाली कृष्णा तुलसी', placement: 'आंगन / धूप खिड़की', unit: '5" मिट्टी गमला / कोको-प्लग' },
  'vana-tulsi': { tagline: 'भारतीय गर्मी में आसानी से बढ़ने वाली लौंग जैसी सुगंध वाली मजबूत वन तुलसी', placement: 'छत / धूप बालकनी', unit: '5" नर्सरी ग्रो बैग' },
  'kapoor-tulsi': { tagline: 'मच्छरों को प्राकृतिक रूप से दूर रखने वाली शांत कपूर सुगंध की तुलसी', placement: 'बालकनी / रसोई खिड़की', unit: '4.5" कोको-प्लग पैक' },
  'lucky-bamboo-glass-bowl': { tagline: 'सफेद नदी कंकड़ व आरओ पानी में तैयार 3-लेयर शुभ लकी बैंबू अरेंजमेंट', placement: 'लिविंग रूम / स्टडी डेस्क', unit: '6.5" कांच बाउल + कंकड़' },
  'jade-kuber-plant': { tagline: 'कम पानी में पनपने वाला सिक्के जैसी मोटी पत्तियों वाला शुभ कुबेर जेड प्लांट', placement: 'प्रवेश द्वार / वर्क डेस्क', unit: '4" सिरेमिक / कोको-प्लग' },
  'parijat-harsingar': { tagline: 'भोर में केसरिया डंठल वाले सुगंधित सफेद फूल गिराने वाला पवित्र पारिजात पौधा', placement: 'छत / गार्डन आंगन', unit: '6" जड़युक्त पौधा पैक' },
  'shami-plant': { tagline: 'सकारात्मकता व कम पानी सहन करने वाला पवित्र व मजबूत वास्तु शमी पौधा', placement: 'छत / मुख्य द्वार धूप', unit: '6" नर्सरी ग्रो बैग' },
  'bel-patra-sapling': { tagline: 'बिना किसी रासायनिक बूस्टर के उगाया गया शुद्ध तीन-पत्तियों वाला बेल पत्र पौधा', placement: 'छत / आंगन', unit: '6" सैपलिंग ग्रो बैग' },
  'peepal-bonsai-indore': { tagline: 'इंदौर आंगन कोनों के लिए प्रशिक्षित उथले गमले का शांत पीपल बोनसाई', placement: 'आंगन / छत', unit: '7" टेराकोटा ट्रे (इंदौर)' },
  'kela-dwarf-courtyard': { tagline: 'गृह पूजा व बड़े छत ड्रमों के लिए हरे चमकदार पत्तों वाला ड्वार्फ केला पौधा', placement: 'आंगन / छत', unit: '8" नर्सरी बैग (इंदौर)' },
  'ashoka-sapling': { tagline: 'तांबे रंग के नए पत्तों व सिंदूरी फूलों के गुच्छों वाला सुंदर सीता अशोक पौधा', placement: 'गेट / जमीन / बड़ा गमला', unit: '6" नर्सरी पैक' },
  'rudraksha-sapling': { tagline: 'भारतीय मौसम के अनुकूल जड़युक्त दुर्लभ पवित्र रुद्राक्ष पौधा', placement: 'छत / आंगन', unit: '6" नर्सरी पैक' },
  'genda-puja-marigold': { tagline: 'पूजा के लिए केसरिया व हल्दी रंग का देसी गेंदा जो सफेद मक्खी को भी रोकता है', placement: 'बालकनी / किनारा', unit: '2 जीवित कोको-प्लग' },

  'meethi-neem-kadi-patta': { tagline: 'दैनिक रसोई तड़के के लिए गहरी जड़ों वाला सुगंधित देसी ड्वार्फ कड़ी पत्ता', placement: 'धूप बालकनी / छत', unit: '5" गमला / डीप रूट पैक' },
  'desi-pudina-pot': { tagline: 'ताजी चटनी व गर्मियों के पेय के लिए तेजी से फैलने वाला सुगंधित देसी पुदीना', placement: 'रसोई खिड़की / बालकनी', unit: '4.5" घना कोको-पॉट' },
  'ajwain-oregano-leaf': { tagline: 'पकौड़ों व पाचक काढ़े के लिए तेज अजवाइन सुगंध वाली मखमली पत्तियां', placement: 'रसोई खिड़की / बालकनी', unit: '4.5" जड़युक्त पॉट' },
  'lemongrass-gavati-chaha': { tagline: 'सुबह की हर्बल चाय व ताजगी के लिए नींबू सुगंध वाली देसी लेमनग्रास', placement: 'बालकनी / छत', unit: '5" जड़ गुच्छा पैक' },
  'kali-mirch-vine': { tagline: 'छनी रोशनी वाली बालकनी में बढ़ने वाली चमकदार दिल-नुमा काली मिर्च बेल', placement: 'छांवदार बालकनी / पिलर', unit: '5" ट्रेलिस कोको-पैक' },
  'maghai-paan-bel': { tagline: 'पूजा व आयुर्वेदिक उपयोग के लिए मुलायम चमकदार पत्तों वाली मगही पान बेल', placement: 'छांव बालकनी / पूजा स्थान', unit: '5" जड़युक्त बेल पैक' },
  'long-coriander-culantro': { tagline: 'तेज गर्मी में भी सुगंधित पत्तियां देने वाला ऑल-सीजन लंबा धनिया', placement: 'रसोई खिड़की / अर्ध-छांव', unit: '4.5" ग्रो पॉट' },
  'meethi-tulsi-stevia': { tagline: 'बिना चीनी हर्बल चाय को मीठा बनाने वाली प्राकृतिक मीठी तुलसी (स्टीविया)', placement: 'रसोई बालकनी', unit: '4.5" कोको-प्लग पैक' },
  'living-ginger-adrak': { tagline: 'मिट्टी के नीचे ताजा जैविक अदरक तैयार करने वाले हरे अंकुरित अदरक पौधे', placement: 'बालकनी ग्रो बैग', unit: '5" अंकुरित राइजोम पॉट' },
  'haldi-turmeric-pot': { tagline: 'सर्दियों में कच्ची जैविक हल्दी देने वाला चौड़े हरे पत्तों का हल्दी पौधा', placement: 'छत / बालकनी', unit: '5" राइजोम ग्रो पॉट' },
  'elaichi-cardamom-indore': { tagline: 'हर्बल चाय व ठंडी छांव के लिए सुगंधित पत्तियों वाला छोटी इलायची पौधा', placement: 'बरामदा / ठंडी बालकनी', unit: '6" नर्सरी बैग (इंदौर)' },
  'tej-patta-bayleaf': { tagline: 'बड़े छत गमलों के लिए चमकदार त्रि-शिरा सुगंधित देसी तेज पत्ता पौधा', placement: 'छत / बालकनी', unit: '6" नर्सरी ग्रो बैग' },
  'desi-oregano-pot': { tagline: 'ताजे सॉस, सूप व टेरास प्लांटर्स के लिए फैलने वाली सुगंधित ऑरेगैनो हर्ब', placement: 'रसोई खिड़की', unit: '4.5" कोको-प्लग' },
  'rosemary-herb-pot': { tagline: 'बालों के तेल व रसोई स्वाद के लिए भारतीय मिट्टी के अनुकूल ताजा रोज़मेरी पौधा', placement: 'धूप रसोई खिड़की', unit: '4.5" वेल-ड्रेन्ड पॉट' },
  'marua-sweet-basil': { tagline: 'ताजे सलाद, पेस्टो व सब्जा बीज के लिए चमकदार मीठी मरुआ तुलसी', placement: 'रसोई खिड़की / बालकनी', unit: '4.5" नर्सरी पॉट' },
  'lahsun-patta-chives': { tagline: 'पराठे व सब्जियों के लिए हल्के लहसुन स्वाद वाले कट-एंड-ग्रो लहसुन पत्ते', placement: 'रसोई खिड़की / बालकनी', unit: '4.5" क्लम्प पॉट' },

  'aloe-vera-ghritkumari': { tagline: 'त्वचा, बालों व प्राथमिक उपचार के लिए ताजे गूदे से भरा देसी एलोवेरा', placement: 'बालकनी / खिड़की सिल', unit: '5" गमला / बेयर-रूट' },
  'giloy-guduchi-vine': { tagline: 'मौसमी काढ़े व प्रतिरोधक शक्ति के लिए मजबूत दिल-नुमा पत्तों की गिलोय बेल', placement: 'छत / बालकनी ग्रिल', unit: '5" जड़युक्त स्टेम पैक' },
  'ashwagandha-sapling': { tagline: 'मालवा जलवायु में पनपने वाला पारंपरिक आयुर्वेदिक अश्वगंधा पौधा', placement: 'धूपदार छत', unit: '5" नर्सरी बैग' },
  'brahmi-bacopa-pot': { tagline: 'हेयर टॉनिक व शांत हर्बल चाय के लिए नमी-प्रेमी जल ब्राह्मी पौधा', placement: 'छांवदार बालकनी / ट्रे', unit: '4.5" नमी पॉट' },
  'insulin-plant-pot': { tagline: 'भारतीय बालकनी वेलनेस केयर के लिए स्पाइरल तने वाला इंसुलिन प्लांट', placement: 'बालकनी / अर्ध-छांव', unit: '5" नर्सरी पैक' },
  'patharchatta-plant': { tagline: 'कम देखभाल में आसानी से बढ़ने वाला आयुर्वेदिक पत्थरचट्टा पौधा', placement: 'बालकनी / खिड़की', unit: '4.5" नर्सरी पॉट' },
  'sadabahar-vinca-desi': { tagline: 'तेज भारतीय गर्मी में भी बारहमासी खिलने वाला गुलाबी व सफेद देसी सदाबहार', placement: 'बालकनी / आंगन', unit: '4.5" गुलाबी + सफेद पैक' },
  'desi-neem-sapling': { tagline: 'आंगन या बड़े बोनसाई रखरखाव के लिए शुद्ध देसी नीम पौधा', placement: 'आंगन / वृक्षारोपण', unit: '6" डीप ग्रो बैग' },
  'shatavari-vine': { tagline: 'नीचे पौष्टिक कंद समेटे कोमल सुई-नुमा हरी पत्तियों की शतावरी बेल', placement: 'बालकनी / ट्रेलिस', unit: '5" नर्सरी पैक' },
  'shankhpushpi-creeper': { tagline: 'शास्त्रीय आयुर्वेद में प्रसिद्ध नाजुक सफेद-नीले फूलों वाली शंखपुष्पी बेल', placement: 'छत हैंगिंग पॉट', unit: '4.5" पॉट' },
  'mulethi-licorice-sapling': { tagline: 'गहरे वर्मीकम्पोस्ट गमलों के लिए मीठी जड़ वाली आयुर्वेदिक मुलेठी', placement: 'छत गहरा कंटेनर', unit: '5" डीप रूट बैग' },
  'kalmegh-herb': { tagline: 'बिना रासायनिक स्प्रे के उगाई गई पारंपरिक मानसून इम्युनिटी कालमेघ बूटी', placement: 'बालकनी / छत', unit: '4.5" ग्रो पॉट' },
  'ardusa-vasaka': { tagline: 'चमकदार पत्तियों व सफेद फूलों वाला पारंपरिक सदाबहार अडूसा पौधा', placement: 'छत / बाड़', unit: '5" नर्सरी बैग' },
  'bhringraj-pot': { tagline: 'घरेलू नारियल-गुड़हल हेयर ऑयल के लिए ताजे जैविक भृंगराज के पत्ते', placement: 'धूप बालकनी', unit: '4.5" नमी पॉट' },
  'mandukaparni-gotukola': { tagline: 'ठंडी सुबह की रोशनी में बढ़ने वाले सिक्के-नुमा मंडूकपर्णी (गोटू कोला) पत्ते', placement: 'अर्ध-छांव बालकनी', unit: '4.5" हैंगिंग / ट्रे पॉट' },

  'motia-mogra': { tagline: 'शाम के गजरों व पूजा के लिए मनमोहक खुशबूदार सफेद मोतिया मोगरा', placement: 'धूप बालकनी / छत', unit: '5" कलियों वाला पैक' },
  'bela-mogra-double': { tagline: 'गुलाब जैसी कई परतों वाले सफेद सुगंधित फूलों वाला डबल बेला मोगरा', placement: 'छत / बालकनी', unit: '5" कलियों वाला पैक' },
  'desi-pink-gulab': { tagline: 'पूजा, गुलाबजल व गुलकंद के लिए कोमल पंखुड़ियों वाला खुशबूदार देसी गुलाब', placement: 'धूप बालकनी / छत', unit: '5" जड़युक्त गमला पैक' },
  'kashmiri-red-gulab': { tagline: 'मजबूत देसी जड़ पर ग्राफ्टेड गहरा मखमली लाल कश्मीरी गुलाब', placement: 'धूपदार छत', unit: '5" ग्राफ्टेड पैक' },
  'red-panchmukhi-gudhal': { tagline: 'दैनिक पूजा व हेयर ऑयल के लिए शुभ पांच-पंखुड़ी लाल देसी गुड़हल', placement: 'छत / आंगन', unit: '5" जड़युक्त बुश पैक' },
  'yellow-peach-gudhal': { tagline: 'साल भर बालकनी को रोशन करने वाले बड़े सुनहरे-पीच रंग के गुड़हल', placement: 'धूप बालकनी', unit: '5" ग्राफ्टेड पैक' },
  'blue-aparajita': { tagline: 'शिव पूजा व शांत नीली हर्बल चाय देने वाली शुभ नील अपराजिता बेल', placement: 'बालकनी ग्रिल / ट्रेलिस', unit: '4.5" ट्रेलिस रेडी' },
  'white-aparajita': { tagline: 'बालकनी ग्रिल पर आसानी से चढ़ने वाली दुर्लभ शुद्ध सफेद अपराजिता बेल', placement: 'बालकनी ग्रिल / आंगन', unit: '4.5" ट्रेलिस रेडी' },
  'raat-ki-rani': { tagline: 'गर्मियों व मानसून की शाम को मीठी सुगंध से महकाने वाली रात की रानी', placement: 'छत / खुला आंगन', unit: '5" नर्सरी पैक' },
  'madhumalti-rangoon': { tagline: 'सफेद से गुलाबी व सिंदूरी रंग बदलने वाले झूमते फूलों की मधुमालती बेल', placement: 'बालकनी आर्च / गेट', unit: '5" ड्वार्फ क्लाइम्बर' },
  'chameli-jasmine': { tagline: 'धूप वाली रेलिंग पर गिरते तारों जैसे सफेद सुगंधित चमेली के फूल', placement: 'छत ट्रेलिस / रेलिंग', unit: '5" क्लाइम्बर पैक' },
  'white-champa-indore': { tagline: 'कम पानी में खिलने वाला सुगंधित सफेद-पीले केंद्र वाला नाग चंपा पौधा', placement: 'छत / आंगन', unit: '7" बैग (इंदौर लोकल)' },
  'sonchafa-indore': { tagline: 'अद्वितीय पारंपरिक मंदिर सुगंध वाला ग्राफ्टेड सुनहरा सोनचाफा पौधा', placement: 'बड़ी छत / लॉन', unit: '8" ग्राफ्टेड बैग (इंदौर)' },
  'single-chandni': { tagline: 'चमकदार हरी झाड़ी पर रोज खिलने वाले सफेद मिनी चांदनी फूल', placement: 'बालकनी / छत', unit: '5" कॉम्पैक्ट झाड़ी' },
  'double-tagar-chandni': { tagline: 'माला व शाम की खुशबू के लिए गार्डेनिया जैसे दोहरे सफेद तगर फूल', placement: 'छत / आंगन', unit: '5" नर्सरी पैक' },
  'pink-kaner-oleander': { tagline: 'कड़ी धूप वाली छतों पर भी लगातार खिलने वाला मजबूत गुलाबी कनेर', placement: 'छत / खुली धूप', unit: '5" नर्सरी बैग' },
  'rajnigandha-tuberose': { tagline: 'गोधूलि बेला में मनमोहक खुशबू बिखेरने वाली रजनीगंधा फूलों की डंडी', placement: 'धूप बालकनी', unit: '5" मल्टी-बल्ब पॉट' },
  'kamini-orange-jasmine': { tagline: 'बारिश के बाद शहद जैसी मीठी खुशबू से भरने वाली मधु कामिनी झाड़ी', placement: 'बालकनी / प्रवेश द्वार', unit: '5" घना पॉट' },

  'bougainvillea-rani-pink': { tagline: 'कम देखभाल व तेज धूप में खिलने वाली चटक रानी गुलाबी बोगनवेलिया', placement: 'धूप रेलिंग / छत', unit: '5" मजबूत नर्सरी पैक' },
  'bougainvillea-sunset-orange': { tagline: 'धूप वाली रेलिंग को रोशन करने वाली टेराकोटा-केसरिया बोगनवेलिया', placement: 'छत पैरापेट', unit: '5" मजबूत पैक' },
  'bougainvillea-white-cascade': { tagline: 'मिट्टी व चूना दीवारों पर बेहद खूबसूरत दिखने वाली सफेद बोगनवेलिया', placement: 'छत पर्गोला', unit: '5" मजबूत पैक' },
  'portulaca-9-oclock': { tagline: 'सुबह 9 बजे के बाद गुलाब जैसे रंग-बिरंगे फूल खिलाने वाली हैंगिंग बेल', placement: 'हैंंगिंग बास्केट / रेलिंग', unit: '5 रंग कटिंग्स' },
  'purslane-sun-rose': { tagline: 'कम पानी व गर्मी में खिलने वाला रंगीन पर्सलेन सन रोज़ कारपेट', placement: 'बालकनी हैंगिंग पॉट', unit: '3 लटकते रंग' },
  'ixora-red-rukmini': { tagline: 'चमकदार पत्तियों पर हफ्तों टिके रहने वाले सिंदूरी इक्सोरा फूलों के गुच्छे', placement: 'बालकनी / आंगन', unit: '5" घना पॉट' },
  'ixora-dwarf-peach': { tagline: 'छोटे गमलों के लिए पेस्टल पीच-कोरल फूलों वाला मिनी ड्वार्फ इक्सोरा', placement: 'टेबल / बालकनी किनारा', unit: '4.5" ड्वार्फ पॉट' },
  'adenium-desert-rose-indore': { tagline: 'खूबसूरत मोटे तने व गुलाबी-सफेद फूलों वाला अडेनियम डेजर्ट रोज़', placement: 'धूपदार बालकनी सिल', unit: '6" टेराकोटा डिश (इंदौर)' },
  'tecoma-yellow-bells': { tagline: 'चिड़ियों व तितलियों को आकर्षित करने वाले सुनहरे पीले घंटी जैसे फूल', placement: 'छत / धूप बालकनी', unit: '5" ड्वार्फ फ्लावरिंग बैग' },
  'petunia-winter-mix': { tagline: 'सर्दियों में बालकनी रेलिंग से झरने वाले मखमली रंग-बिरंगे पिटुनिया फूल', placement: 'रेलिंग प्लांटर', unit: '3 मिक्स्ड प्लग' },
  'dianthus-sweet-william': { tagline: 'लौंग जैसी हल्की महक वाले कटावदार गुलाबी-लाल डायंथस फूल', placement: 'विंडो बॉक्स / बालकनी', unit: '2 फूलदार प्लग' },
  'calendula-golden-pot': { tagline: 'धूप किनारे व हर्बल त्वचा देखभाल के लिए सुनहरे कैलेंडुला फूल', placement: 'बालकनी / रसोई किनारा', unit: '4.5" ग्रो पॉट' },
  'zinnia-patio-mix': { tagline: 'गर्मियों में तितलियों को बुलाने वाले बोल्ड रंगीन ड्वार्फ ज़िनिया फूल', placement: 'छत / पॉलिनेटर कोना', unit: '2 कलियों वाले प्लग' },
  'guldaudi-chrysanthemum': { tagline: 'सर्दियों में माला व घर सजावट के लिए सुनहरे पॉम-पॉम गुलदाउदी फूल', placement: 'बालकनी / छत', unit: '5" मल्टी-बड पॉट' },
  'lantana-trailing-gold': { tagline: 'बहुत कम पानी में फैलने वाला तितली-प्रिय सुनहरा लैंटाना पौधा', placement: 'धूप रेलिंग / बास्केट', unit: '4.5" हैंगिंग पैक' },

  'golden-money-plant': { tagline: 'कमरे या पानी की बोतल में आसानी से बढ़ने वाला सुनहरा मनी प्लांट', placement: 'लिविंग रूम / स्टडी शेल्फ', unit: '4.5" नर्सरी पॉट' },
  'marble-queen-pothos': { tagline: 'क्रीम-हरे संगमरमरी पत्तों वाला शांत और सुंदर मार्बल क्वीन मनी प्लांट', placement: 'उजला इनडोर कोना', unit: '4.5" नर्सरी पॉट' },
  'neon-pothos': { tagline: 'कम रोशनी वाले कमरों में चमक बिखेरने वाला नियॉन लाइम मनी प्लांट', placement: 'बेडरूम / छांवदार हॉल', unit: '4.5" हैंगिंग / टेबल पॉट' },
  'areca-palm-indore': { tagline: 'घर की हवा को प्राकृतिक नमी व ऑक्सीजन देने वाला घना एरेका पाम', placement: 'लिविंग रूम / फ़ोयर', unit: '8" नर्सरी पॉट (इंदौर)' },
  'snake-plant-zeylanica': { tagline: 'रात में भी ऑक्सीजन देने वाला कम-पानी का मजबूत स्नेक प्लांट', placement: 'बेडरूम / वर्क डेस्क', unit: '5" बेयर-रूट / पॉट' },
  'moonshine-snake-plant': { tagline: 'सिल्वर-सेज रंगत वाली आधुनिक व मिनिमल मूनशाइन स्नेक प्लांट किस्म', placement: 'बेडसाइड / डेस्क', unit: '4.5" पॉट पैक' },
  'dwarf-hahnii-snake': { tagline: 'स्टडी टेबल और कॉफी टेबल के लिए कमल जैसा छोटा ड्वार्फ स्नेक प्लांट', placement: 'ऑफिस डेस्क / कॉफी टेबल', unit: '4" डेस्क पॉट' },
  'peace-lily-spathiphyllum': { tagline: 'कमरे की हवा शुद्ध करने वाले सफेद फूलों वाला शांत पीस लिली पौधा', placement: 'लिविंग रूम / छांव हॉल', unit: '5" कोको-रूट पैक' },
  'zz-plant-zamioculcas': { tagline: 'एसी कमरे और बहुत कम रोशनी में भी चमकदार रहने वाला ज़ेड-ज़ेड प्लांट', placement: 'एसी रूम / हॉलवे', unit: '5" जड़युक्त बल्ब पैक' },
  'spider-plant-chlorophytum': { tagline: 'पालतू-सुरक्षित और हवा शुद्ध करने वाला धारीदार स्पाइडर प्लांट', placement: 'किचन शेल्फ / हैंगिंग', unit: '4.5" हैंगिंग / शेल्फ पॉट' },
  'burgundy-rubber-plant': { tagline: 'कमरे में गहरी बरगंडी-ऑलिव सुंदरता जोड़ने वाला रबर प्लांट', placement: 'रोशन कोना / बालकनी', unit: '6" नर्सरी पैक' },
  'syngonium-pink-arrowhead': { tagline: 'कम रोशनी में आसानी से बढ़ने वाला कोमल गुलाबी सिंघोनियम पौधा', placement: 'डेस्क / छांवदार शेल्फ', unit: '4.5" टेबल पॉट' },
  'monstera-deliciosa-indore': { tagline: 'इंदौर लिविंग रूम के लिए कटे हुए बड़े पत्तों वाला मॉन्स्टेरा शोपीस', placement: 'लिविंग रूम सेंटरपीस', unit: '7" नर्सरी पॉट (इंदौर)' },
  'aglaonema-red-valentine': { tagline: 'टेराकोटा-लाल पत्तों वाला कम रोशनी में पनपने वाला एग्लोनिमा पौधा', placement: 'ड्राइंग रूम टेबल', unit: '5" पॉट पैक' },
  'boston-hanging-fern': { tagline: 'बालकनी और बरामदे में प्राकृतिक ठंडक देने वाला घना बोस्टन फर्न', placement: 'छांवदार बालकनी', unit: '5" हैंगिंग रेडी' },
  'indoor-bamboo-palm': { tagline: 'छोटे इनडोर कोनों के लिए पालतू-सुरक्षित कॉम्पैक्ट बैंबू पाम', placement: 'बेडरूम / स्टडी', unit: '5" जड़युक्त क्लस्टर' },

  'kagzi-nimbu-grafted': { tagline: 'छत के गमलों में जल्दी फल देने वाला पतले छिलके का बारहमासी कागज़ी नींबू', placement: 'धूप छत / 18" गमला', unit: '6" ग्राफ्टेड पौधा' },
  'seedless-nimbu': { tagline: 'रसीले और बीज-रहित फलों वाली सुगंधित नींबू की ग्राफ्टेड किस्म', placement: 'छत ड्रम / गमला', unit: '6" ग्राफ्टेड पैक' },
  'bhagwa-anar-dwarf': { tagline: '16–18 इंच छत ग्रो-बैग में गहरे लाल फल देने वाला ड्वार्फ भगवा अनार', placement: 'धूपदार छत', unit: '6" ग्राफ्टेड पौधा' },
  'allahabad-amrud-indore': { tagline: 'छत के बड़े टब में मीठे अमरूद देने वाला एयर-लेयर्ड सफेदा अमरूद', placement: 'छत / आंगन', unit: '8" ग्राफ्टेड बैग (इंदौर)' },
  'kalipatti-chiku-indore': { tagline: 'इंदौर आंगन में शहद जैसे मीठे फल देने वाला सदाबहार ग्राफ्टेड चीकू', placement: 'छत / लॉन', unit: '8" ग्राफ्टेड बैग (इंदौर)' },
  'dwarf-cavendish-banana-indore': { tagline: 'जैविक खाद व मल्चिंग से छत ड्रम में फल देने वाला जी-9 ड्वार्फ केला', placement: 'आंगन / गहरा ड्रम', unit: '8" नर्सरी बैग (इंदौर)' },
  'karonda-bush': { tagline: 'अचार व चटनी के लिए खट्टे-मीठे गुलाबी बेर देने वाली मजबूत करौंदा झाड़ी', placement: 'छत / बाउंड्री', unit: '5" नर्सरी पैक' },
  'kamrakh-starfruit-indore': { tagline: 'सुनहरे स्टार फ्रूट फल देने वाला सुंदर ग्राफ्टेड कमरख पौधा', placement: 'छत / आंगन', unit: '8" ग्राफ्टेड बैग (इंदौर)' },
  'cherry-tomato-vine': { tagline: '12 इंच गमले में गुच्छों में मीठे चेरी टमाटर देने वाला स्वस्थ पौधा', placement: 'धूपदार बालकनी', unit: '4.5" स्वस्थ प्लग' },
  'desi-hari-mirch-pot': { tagline: 'रसोई के बाहर ताजी तीखी मिर्च देने वाला भारी फलदार देसी मिर्च पौधा', placement: 'किचन बालकनी', unit: '4.5" कलियों वाला प्लग' },
  'kitchen-baingan-pot': { tagline: 'शुद्ध वर्मीकम्पोस्ट में तैयार देसी भर्ता बैंगन का मजबूत पौधा', placement: 'छत ग्रो बैग', unit: '4.5" स्वस्थ प्लग' },
  'red-strawberry-pot': { tagline: 'हल्की भारतीय सर्दियों में ताजे लाल फल देने वाला हैंगिंग स्ट्रॉबेरी पॉट', placement: 'हैंंगिंग बास्केट / बालकनी', unit: '4.5" रनर पॉट' },
  'krishna-kamal-passionfruit': { tagline: 'पवित्र बैंगनी-सफेद कृष्ण कमल फूल और सुगंधित पैशन फ्रूट देने वाली बेल', placement: 'छत पर्गोला / ग्रिल', unit: '5" ट्रेलिस क्लाइम्बर' },
  'dwarf-anjeer-fig': { tagline: 'धूपदार छत गमले में मीठे जैविक अंजीर देने वाला पूना ड्वार्फ अंजीर', placement: 'छत / 18" ड्रम', unit: '6" जड़युक्त पौधा' },
  'lucky-bamboo-2-layer-spiral': { tagline: 'स्टडी डेस्क और उपहार के लिए आरओ पानी में तैयार स्पाइरल लकी बैंबू', placement: 'स्टडी डेस्क / रिसेप्शन', unit: '4.5" गिफ्ट कप + पत्थर' },
  'crassula-ovata-money-tree': { tagline: 'वास्तु व आर्थिक समृद्धि के लिए प्रसिद्ध मोटे तने वाला क्रासुला जेड ट्री', placement: 'वर्क डेस्क / दक्षिण-पूर्व खिड़की', unit: '4.5" टेराकोटा पॉट / प्लग' },
  'crassula-gollum-jade': { tagline: 'सर्दियों में लाल किनारों वाले अनोखे नलिकाकार क्रासुला गोलम जेड पत्ते', placement: 'स्टडी डेस्क / उजली खिड़की', unit: '4" सिरेमिक सक्युलेंट कप' },
  'thuja-morpankhi-vastu': { tagline: 'मुख्य द्वार की जोड़ी में लगने वाला सदाबहार वास्तु मोरपंख़ी / विद्या पौधा', placement: 'मुख्य द्वार जोड़ी / आंगन', unit: '5" नर्सरी पॉली बैग' },
  'fiddle-leaf-fig-ficus': { tagline: 'लिविंग रूम को रॉयल लुक देने वाला चौड़े पत्तों का फिडल लीफ फिग', placement: 'लिविंग रूम कोना', unit: '7" आर्किटेक्चरल टब (इंदौर)' },
  'satin-pothos-scindapsus': { tagline: 'कम रोशनी में मखमली चांदी जैसी चमक बिखेरने वाला सिल्वर सैटिन पोथोस', placement: 'शेल्फ / बेडरूम हैंगर', unit: '4.5" ट्रेलिंग पॉट' },
  'calathea-orbifolia': { tagline: 'पालतू जानवरों के लिए सुरक्षित गोल धारीदार पत्तों वाला कैलाथिया प्रेयर प्लांट', placement: 'छांवदार हॉल / एसी डेस्क', unit: '5" मॉइस्चर पॉट' },
  'anthurium-red-flamingo': { tagline: 'हफ्तों तक खिलने वाले चमकीले लाल दिल-नुमा फूलों का एन्थ्यूरियम पौधा', placement: 'ड्राइंग रूम सेंटरपीस', unit: '5.5" कोको-चिप खिलता पॉट' },
  'philodendron-birkin': { tagline: 'गहरे हरे पत्तों पर सफेद धारी वाला कॉम्पैक्ट फिलोडेंड्रोन बर्किन पौधा', placement: 'कॉफी टेबल / स्टडी', unit: '4.5" कॉम्पैक्ट टेबल पॉट' },
  'philodendron-heartleaf': { tagline: 'कम रोशनी में अलमारियों से नीचे झूलने वाली चमकदार हार्टलीफ बेल', placement: 'बुकशेल्फ / हॉलवे', unit: '4.5" हैंगिंग / ट्रेल प्लग' },
  'croton-petra-colorful': { tagline: 'लाल, सुनहरे और हरे रंगों की पत्तियों वाला चमकदार क्रोटन पेट्रा पौधा', placement: 'रोशन खिड़की / बालकनी', unit: '5" नर्सरी फोलिएज बैग' },
  'dieffenbachia-dumb-cane': { tagline: 'ऑफिस रिसेप्शन व कम रोशनी के लिए सफेद छींटों वाला मजबूत डिफेनबैकिया', placement: 'हॉलवे / ऑफिस कोना', unit: '5" नर्सरी फोलिएज पॉट' },
  'song-of-india-dracaena': { tagline: 'सुनहरे किनारों वाली पत्तियों का सदाबहार सॉन्ग ऑफ इंडिया पौधा', placement: 'बालकनी कोना / सनरूम', unit: '5" ब्रेडेड स्टेम पैक' },
  'dracaena-marginata': { tagline: 'हवा से विषाक्त गैसें कम करने वाला पतला आधुनिक ड्रैगन प्लांट', placement: 'लिविंग कॉर्नर / स्टडी', unit: '5" आर्किटेक्चरल स्लिम पैक' },
  'schefflera-umbrella': { tagline: 'छतरी जैसे सुनहरे-हरे पत्तों वाला गर्मी-सहने वाला शेफलेरा पौधा', placement: 'लॉबी / छांवदार बालकनी', unit: '5" नर्सरी बैग' },
  'araucaria-christmas-tree': { tagline: 'समान स्तर की कोमल टहनियों वाला सदाबहार क्रिसमस ट्री / अरोकेरिया', placement: 'फ़ोयर / बालकनी कोना', unit: '6" जड़युक्त नर्सरी बैग' },
  'ficus-starlight-benjamina': { tagline: 'क्रीम-सफेद किनारों वाला बोनसाई और आंगन के लिए सुंदर स्टारलाइट फाइकस', placement: 'रोशन खिड़की / छत किनारा', unit: '5" ब्रेडेड नर्सरी पैक' },
  'echeveria-elegans-lotus': { tagline: 'हफ्ते में केवल एक बार पानी मांगने वाला कमल-नुमा एकेवेरिया सक्युलेंट', placement: 'वर्क डेस्क / किचन सिल', unit: '3.5" टेराकोटा मिनी कप' },
  'haworthia-zebra-succulent': { tagline: 'कमरे की ट्यूबलाइट में भी मस्त बढ़ने वाला सफेद धारीदार ज़ेब्रा सक्युलेंट', placement: 'लैपटॉप डेस्क / बुकशेल्फ', unit: '3.5" ग्रिटी मिक्स मिनी पॉट' },
  'syngonium-neon-robusta': { tagline: 'कम रोशनी में गुलाबी आभा बिखेरने वाला निऑन पिंक सिंघोनियम पौधा', placement: 'बेडसाइड / छांवदार रैक', unit: '4.5" टेबल पॉट' },
  'yellow-english-gulab': { tagline: 'भारतीय छत पर भारी फूल देने वाला चमकदार पीला ग्राफ्टेड गुलाब', placement: 'धूपदार बालकनी / छत', unit: '5" मजबूत देसी रूटस्टॉक' },
  'white-iceberg-gulab': { tagline: 'साल भर सफेद फूलों के गुच्छे देने वाला कांटा-रहित आइसबर्ग गुलाब', placement: 'बालकनी / छत', unit: '5" देसी रूटस्टॉक पैक' },
  'button-mini-gulab': { tagline: 'छोटे गमलों में दर्जनों लाल-गुलाबी कलियां देने वाला कश्मीरी बटन गुलाब', placement: 'बालकनी रेलिंग / सिल', unit: '4.5" कॉम्पैक्ट कलियों वाला पॉट' },
  'dahlia-winter-queen': { tagline: 'सर्दियों की छत की शोभा बढ़ाने वाले बड़े थाली-आकार के डहेलिया फूल', placement: 'छत / धूपदार बालकनी', unit: '5" कंद कोको-पैक' },
  'geranium-balcony-red': { tagline: 'सुगंधित गोल पत्तों के साथ चटक लाल गुच्छों वाला बालकनी जिरेनियम', placement: 'रेलिंग बॉक्स / हैंग बास्केट', unit: '4.5" स्वस्थ कलियों का पॉट' },
  'gazania-sun-flower': { tagline: 'तेज धूप में चमकने वाले नारंगी-सुनहरे धारीदार गज़ेनिया फूल (जोड़ी)', placement: 'धूप मुंडेर / विंडो बॉक्स', unit: '2 मिक्स चटक प्लग' },
  'mini-sunflower-pot': { tagline: 'मधुमक्खियों को बुलाने वाला डेढ़ फीट का बौना बालकनी सूरजमुखी पौधा', placement: 'छत / धूपदार बालकनी', unit: '5" कॉम्पैक्ट कलियों वाला पॉट' },
  'allamanda-golden-trumpet': { tagline: 'मुख्य गेट व आर्च पर बड़े पीले घंटी फूल देने वाली अलामांडा बेल', placement: 'गेट आर्च / छत रेल', unit: '5" ट्रेलिस क्लाइम्बर पैक' },
  'cypress-golden-lemon': { tagline: 'छूने पर ताजी नींबू जैसी खुशबू छोड़ने वाला सुनहरा लेमन साइप्रस', placement: 'रोशन बालकनी / प्रवेश द्वार', unit: '5" निऑन चार्ट्रूज़ कोन' },
  'table-kamini-bonsai': { tagline: 'बालकनी टेबल के लिए घने छोटे पत्तों वाला ड्वार्फ मिनी टेबल कामिनी', placement: 'बालकनी टेबल / ऑफिस डेस्क', unit: '4.5" क्लाउड-ट्रिम्ड पॉट' },
  'mango-amrapali-indore': { tagline: '20 इंच छत ड्रम में मीठे फल देने वाला नियमित फलदायी आम्रपाली आम', placement: 'छत ड्रम / गार्डन लॉन', unit: '8" ग्राफ्टेड बैग (इंदौर)' },
  'dragon-fruit-cuttings': { tagline: 'तेज धूप वाली छत पर लाल गूदे वाला स्वास्थ्यवर्धक कमलम (ड्रैगन फ्रूट)', placement: 'धूपदार छत पोस्ट / गमला', unit: '5" कांटा-रहित जड़युक्त कटिंग' },
  'brahma-kamal-night-blooming': { tagline: 'भारतीय बालकनी व छत पर रात को खिलने वाला पवित्र ऑर्किड-कैक्टस ब्रह्म कमल', placement: 'छांवदार बालकनी / छत कोना', unit: '5" जड़युक्त कटिंग / कोको-प्लग' },
  'laxmi-kamal-succulent': { tagline: 'धनतेरस, दिवाली व वास्तु डेस्क के लिए कमल-आकार का शुभ लक्ष्मी कमल सक्युलेंट', placement: 'पूर्व खिड़की / पूजा कोना', unit: '4" कमल रोज़ेट कप' },
  'vishnu-kamal-succulent': { tagline: 'लक्ष्मी कमल के साथ जोड़ी बनाने वाला सिल्वर-हरे रंग का शुभ विष्णु कमल सक्युलेंट', placement: 'पूजा शेल्फ / स्टडी डेस्क', unit: '4" कमल रोज़ेट कप' },
  'divya-kamal-trio-combo': { tagline: 'एक साथ ब्रह्म कमल, लक्ष्मी कमल और विष्णु कमल का संपूर्ण शुभ वास्तु तिकड़ी पैक', placement: 'पूजा बालकनी / प्रवेश व डेस्क', unit: '3 स्वस्थ कोको-प्लग सेट' },
  'dwarf-bowl-lotus-tuber': { tagline: '14 इंच बालकनी टब व पीतल उरली में खिलने वाला असली छोटा रक्त कमल कंद', placement: 'धूप वाला कमल टब / उरली', unit: '1 जीवित कंद + गाइड' },
  'tropical-water-lily-kumudini': { tagline: 'बालकनी वाटर बाउल में दिन में खिलने वाली सुगंधित नीली-गुलाबी कुमुदिनी लिली', placement: 'बालकनी उरली / वाटर टब', unit: '1 जलीय राइजोम' },
  'kadam-cadamba-sapling': { tagline: 'श्री कृष्ण प्रिय मानसून में गोल खुशबूदार फूल देने वाला पवित्र कदम्ब पौधा', placement: 'आंगन लॉन / फार्महाउस', unit: '7" नर्सरी पौधा (इंदौर)' },
  'gandharaj-gardenia-fragrant': { tagline: 'शाम को पूरी बालकनी को मनमोहक मीठी खुशबू से भरने वाला मखमली सफेद गंधराज', placement: 'बालकनी / बरामदा कोना', unit: '5" कलियों वाला पैक' },
  'kunda-star-jasmine': { tagline: 'सर्दियों में मोगरा रुकने पर सफेद पूजा फूलों से लदने वाली मजबूत कुंद झाड़ी', placement: 'छत / आंगन द्वार', unit: '5" मजबूत फूल पैक' },
  'juhi-autumn-jasmine': { tagline: 'गजरों व शाम की पूजा के लिए शहद जैसी सुगंध वाली कोमल सफेद जूही बेल', placement: 'बालकनी ग्रिल / ट्रेलिस', unit: '5" जड़युक्त बेल पैक' },
  'red-champa-plumeria': { tagline: 'कड़ी धूप व कम पानी में खिलने वाला खुशबूदार गहरा गुलाबी-लाल चम्पा', placement: 'धूप छत / आंगन', unit: '7" बैग (इंदौर लोकल)' },
  'nag-champa-pudica': { tagline: 'साल के लगभग 10 महीने बिना रुके सफेद चम्पा गुच्छे देने वाला सदाबहार नाग चम्पा', placement: 'धूप बालकनी / आंगन', unit: '6" शाखाओं वाला बैग' },
  'bakul-maulshree-tree': { tagline: 'सूखने के बाद भी शांत सुगंध बनाए रखने वाला पवित्र मंदिर वृक्ष मौलश्री (बकुल)', placement: 'आंगन / ड्राइववे किनारा', unit: '6" गहरा सैपलिंग बैग' },
  'double-blue-aparajita': { tagline: 'शिव पूजा व नीली हर्बल चाय के लिए गहरे नीले दोहरी पंखुड़ी वाली अपराजिता बेल', placement: 'बालकनी रेलिंग / पूजा आर्च', unit: '4.5" ट्रेलिस बेल पैक' },
  'black-velvet-gulab': { tagline: 'गहरे मखमली मैरून-काले रंग की पंखुड़ियों वाला दुर्लभ ब्लैक वेलवेट गुलाब', placement: 'धूपदार छत / बालकनी', unit: '5" ग्राफ्टेड कलेक्टर पैक' },
  'parda-bel-curtain-creeper': { tagline: 'बालकनी में हरी झरने जैसी प्राकृतिक प्राइवेसी स्क्रीन बनाने वाली तेज पर्दा बेल', placement: 'बालकनी रेलिंग / फ्लैट स्क्रीन', unit: '5" जड़युक्त बेल पैक' },
  'bleeding-heart-vine': { tagline: 'सफेद पत्तियों में लाल दिल जैसे फूल लटकाने वाली सुंदर ब्लीडिंग हार्ट बेल', placement: 'बरामदा आर्च / ग्रिल', unit: '5" खिलती बेल पैक' },
  'mussaenda-queen-pink': { tagline: 'गर्मियों की तेज धूप में गुलाबी पत्तियों से सजी रहने वाली आकर्षक मुसैन्डा झाड़ी', placement: 'धूपदार छत / लॉन किनारा', unit: '6" नर्सरी बुश (इंदौर)' },
  'kalanchoe-flaming-katy': { tagline: 'कम पानी में 8+ हफ्तों तक चमकदार लाल-नारंगी गुच्छे खिलाने वाला कलेंचो सक्युलेंट', placement: 'बालकनी सिल / रोशन डेस्क', unit: '4.5" कलियों वाला पॉट' },
  'string-of-pearls-succulent': { tagline: 'मोतियों की लड़ी जैसा नीचे झूलने वाला वायरल हैंगिंग बास्केट स्ट्रिंग ऑफ पर्ल्स', placement: 'हैंगिंग बालकनी / ऊंचा शेल्फ', unit: '4" हैंगिंग कप' },
  'burros-tail-sedum': { tagline: 'बहुत कम पानी में गुंथी चोटियों की तरह लटकने वाला सुंदर बरोज़ टेल सक्युलेंट', placement: 'खिड़की हैंगर / शेल्फ', unit: '4" हैंगिंग सक्युलेंट कप' },
  'panda-plant-succulent': { tagline: 'मखमली चांदी-भूरे किनारों वाले पत्तों का क्यूट टेबल पांडा प्लांट सक्युलेंट', placement: 'स्टडी डेस्क / धूप खिड़की', unit: '4" सक्युलेंट कप' },
  'moon-cactus-grafted': { tagline: 'चटक लाल-सुनहरे रंग के ताज वाला कम देखभाल का गिफ्ट मून कैक्टस', placement: 'लैपटॉप डेस्क / गिफ्ट टेबल', unit: '3.5" ग्राफ्टेड कप' },
  'rubber-plant-tineke': { tagline: 'क्रीम, हल्के गुलाबी और गहरे हरे पत्तों वाला रॉयल वेरीगेटेड टिनीकी रबर प्लांट', placement: 'लिविंग रूम कोना / बरामदा', unit: '6" डिजाइनर फोलिएज बैग' },
  'curly-spider-plant-bonnie': { tagline: 'पालतू-सुरक्षित और हवा शुद्ध करने वाला घुंघराले धारीदार पत्तों का स्पाइडर प्लांट', placement: 'किचन खिड़की / हैंग बास्केट', unit: '4.5" हैंगिंग / टेबल पॉट' },
  'raven-zz-black': { tagline: 'एसी कमरे व कम रोशनी में चमकने वाली काली पत्तियों का ट्रेंडी रेवन जेड-जेड प्लांट', placement: 'एसी बेडरूम / स्टूडियो डेस्क', unit: '5" मजबूत बल्ब प्लग' },
  'njoy-pothos-variegated': { tagline: 'छोटी मेज व शेल्फ के लिए सफेद-हरे चटक पत्तों वाला कॉम्पैक्ट एन्जॉय मनी प्लांट', placement: 'स्टडी शेल्फ / ऑफिस डेस्क', unit: '4.5" कॉम्पैक्ट डेस्क पॉट' },
  'aglaonema-snow-white': { tagline: 'हफ्ते में एक बार पानी में कम रोशनी वाला लिविंग रूम सजाने का स्नो व्हाइट एग्लोनिमा', placement: 'ड्राइंग रूम / ऑफिस टेबल', unit: '5" घना फोलिएज पैक' },
  'caladium-angel-wings': { tagline: 'कम देखभाल वाले जीवित कंदों से उगने वाले दिल-नुमा रंगीन कैलेडियम पत्ते', placement: 'छांवदार बालकनी / पोर्च', unit: '2 जीवित रंगीन कंद + गाइड' },
  'aralia-ming-fabian': { tagline: 'बोनसाई जैसा शांत व नाजुक पत्तेदार लुक देने वाला अरेलिया मिंग मिनि ट्री', placement: 'स्टडी टेबल / छांव बरामदा', unit: '5" मिनि-ट्री नर्सरी पैक' },
  'syngonium-white-butterfly': { tagline: 'कम रोशनी व पंच-तत्व वास्तु संतुलन के लिए शुभ सफेद बटरफ्लाई सिंघोनियम', placement: 'बेडसाइड / छांव रैक', unit: '4.5" लो-लाइट प्लग' },
  'rain-lily-zephyranthes': { tagline: 'मानसून की पहली फुहार के साथ ही गुलाबी फूलों से भर जाने वाले बरसाती लिली बल्ब', placement: 'रेलिंग बॉक्स / क्यारी किनारा', unit: '6 जीवित बल्ब + प्लग' },
  'canna-lily-dwarf-red': { tagline: 'तेज गर्मी में भी बड़े लाल-नारंगी फूलों के गुच्छे खिलाने वाली बौनी केली (कैना लिली)', placement: 'छत किनारा / धूप गमला', unit: '5" अंकुरित राइजोम' },
  'taiwan-pink-guava-grafted': { tagline: '18 इंच छत ड्रम में पहले ही साल मीठे गुलाबी फल देने वाला ग्राफ्टेड ताइवान पिंक अमरूद', placement: '18" छत ड्रम / गार्डन', unit: '6" ग्राफ्टेड बैग (इंदौर)' },
  'sitaphal-nmk1-grafted': { tagline: 'मालवा-इंदौर का मशहूर बड़ा व मीठा ग्राफ्टेड एनएमके-1 सुनहरा सीताफल पौधा', placement: 'छत ड्रम / आंगन मिट्टी', unit: '8" ग्राफ्टेड बैग (इंदौर)' },
  'baramasi-mitha-santra': { tagline: 'साल में कई बार रसीले मीठे फल देने वाला छत ड्रम अनुकूल बारहमासी मीठा संतरा', placement: 'धूपदार छत / लॉन', unit: '8" ग्राफ्टेड बैग (इंदौर)' },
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
  'microgreens-starter-kit': {
    name: 'Balcony Microgreens Starter Kit (Coco Peat + Heirloom Seeds)',
    shortName: 'Balcony Microgreens Starter Kit',
    secondaryName: '6-Harvest Zero-Soil Windowsill Box',
    tagline: 'Harvest fresh, pesticide-free fenugreek, mustard, radish & mung shoots in 7–9 days',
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
  'microgreens-starter-kit': {
    name: 'Balcony Microgreens Starter Kit (Coco Peat + Desi Beej)',
    shortName: 'Balcony Microgreens Starter Kit',
    secondaryName: '7-Din Taaza Rasoi Greens Kit',
    tagline: 'Methi, Rai, Mooli & Moong ke fresh chemical-free microgreens sirf 7–9 din me',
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

  const hiPlant = PLANT_HI_TAGLINES[product.id];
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
