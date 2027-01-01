import type {
  DosageRow,
  IllustrationKey,
  PlantCategory,
  PlantTag,
  Product,
  SunlightLevel,
  WaterNeed,
} from '../types';

export type PlantMetaLanguage = 'en' | 'hi' | 'hinglish';

export type RawPlantTuple = [
  id: string,
  name: string,
  hindiName: string,
  botanicalName: string,
  category: Exclude<PlantCategory, 'All Plants'>,
  price: number,
  unit: string,
  sunlight: SunlightLevel,
  water: WaterNeed,
  placement: string,
  tags: PlantTag[],
  illustration: IllustrationKey,
  indoreOnly: boolean,
  aliases: string,
  tagline: string
];

export const PLANT_CATEGORIES: PlantCategory[] = [
  'All Plants',
  'Sacred & Vastu',
  'Kitchen & Spices',
  'Medicinal & Ayurvedic',
  'Fragrant & Puja Flowers',
  'Balcony Blooms',
  'Air-Purifying Indoor',
  'Fruits & Edibles',
];

export const PLANT_CATEGORY_COUNTS: Record<Exclude<PlantCategory, 'All Plants'>, number> = {
  'Sacred & Vastu': 24,
  'Kitchen & Spices': 17,
  'Medicinal & Ayurvedic': 15,
  'Fragrant & Puja Flowers': 28,
  'Balcony Blooms': 28,
  'Air-Purifying Indoor': 46,
  'Fruits & Edibles': 19,
};

export const PLANT_CATEGORY_LABELS: Record<
  PlantMetaLanguage,
  Record<PlantCategory, string>
> = {
  en: {
    'All Plants': 'All Plants',
    'Sacred & Vastu': 'Sacred & Vastu',
    'Kitchen & Spices': 'Kitchen & Spices',
    'Medicinal & Ayurvedic': 'Medicinal & Ayurvedic',
    'Fragrant & Puja Flowers': 'Fragrant & Puja Flowers',
    'Balcony Blooms': 'Balcony Blooms',
    'Air-Purifying Indoor': 'Air-Purifying Indoor',
    'Fruits & Edibles': 'Fruits & Edibles',
  },
  hi: {
    'All Plants': 'सभी पौधे',
    'Sacred & Vastu': 'पवित्र व वास्तु',
    'Kitchen & Spices': 'रसोई व मसाले',
    'Medicinal & Ayurvedic': 'औषधीय व आयुर्वेदिक',
    'Fragrant & Puja Flowers': 'सुगंधित व पूजा फूल',
    'Balcony Blooms': 'बालकनी के फूल',
    'Air-Purifying Indoor': 'हवा शुद्ध करने वाले इनडोर',
    'Fruits & Edibles': 'फल व सब्जियां',
  },
  hinglish: {
    'All Plants': 'Sabhi Paudhe',
    'Sacred & Vastu': 'Shubh & Vastu Plants',
    'Kitchen & Spices': 'Rasoi & Masala Herbs',
    'Medicinal & Ayurvedic': 'Aushadhi & Ayurveda',
    'Fragrant & Puja Flowers': 'Khushboodar & Puja Phool',
    'Balcony Blooms': 'Balcony Flowering',
    'Air-Purifying Indoor': 'Indoor Air-Purifying',
    'Fruits & Edibles': 'Phal & Sabziyaan',
  },
};

export function getFastPlantCategoryLabel(
  category: PlantCategory,
  lang: PlantMetaLanguage
): string {
  return PLANT_CATEGORY_LABELS[lang]?.[category] ?? category;
}

export function buildPlantDosageGuide(
  name: string,
  sunlight: SunlightLevel,
  water: WaterNeed,
  placement: string
): DosageRow[] {
  const waterInstruction =
    water === 'Daily Light'
      ? 'Light morning watering keeping topsoil moist, never waterlogged'
      : water === 'Every 2-3 Days'
        ? 'Water thoroughly when top 1.5" soil feels dry'
        : 'Allow top 2–3" soil to dry completely before watering';

  return [
    {
      plantType: 'Light & Placement',
      dosage: `${sunlight} • Best in ${placement}`,
      frequency: 'Rotate pot weekly',
    },
    {
      plantType: 'Watering Rhythm',
      dosage: waterInstruction,
      frequency: water,
    },
    {
      plantType: `Organic Feeding (${name.split('(')[0].trim()})`,
      dosage: '100 g Vermicompost + Neem Khali + fortnightly dusk Neem mist',
      frequency: 'Every 20–25 days',
    },
  ];
}

export function hydratePlantTuple(row: RawPlantTuple): Product {
  const [
    id,
    name,
    hindiName,
    botanicalName,
    plantCategory,
    price,
    unit,
    sunlight,
    water,
    placement,
    tags,
    illustration,
    indoreOnly,
    aliases,
    tagline,
  ] = row;

  const isBowl = id === 'lucky-bamboo-glass-bowl';

  return {
    id,
    name,
    shortName: name.split('(')[0].trim(),
    hindiName,
    botanicalName,
    isLivePlant: true,
    plantCategory,
    category: 'Live Plants',
    price,
    unit,
    badge: indoreOnly ? 'Indore Same-Day' : 'Pan-India Coco-Plug',
    indoreOnly,
    sunlight,
    water,
    placement,
    tags,
    searchAliases: `${aliases} ${hindiName} ${botanicalName} ${plantCategory} ${sunlight} ${placement} ${tags.join(' ')}`,
    tagline,
    description: isBowl
      ? 'Our signature indoor study and living-room arrangement, rooted cleanly in Indore using RO-conditioned water to prevent leaf-tip browning. Includes a thick round borosilicate glass bowl, washed white river pebbles, and a breathable care card.'
      : `${tagline}. Acclimatized organically at Mali India’s Indore nursery without synthetic growth hormones, packed in breathable moisture-retentive coco-moss for stress-free arrival.`,
    ingredients: isBowl
      ? [
          '19-stalk 3-Tier Healthy Dracaena sanderiana (Acclimatized in Indore)',
          'Crystal-clear Round Borosilicate Glass Bowl (6.5 inch diameter)',
          'Washed Natural White River Pebbles + Crimson Silk Ribbon',
        ]
      : [
          `Healthy Nursery-Conditioned ${name} (${botanicalName})`,
          'Grown in 100% Chemical-Free Vermicompost + Neem Khali Potting Mix',
          'Includes Printed Seasonal Care & Watering Card',
        ],
    dosageGuide: isBowl
      ? [
          {
            plantType: 'Water Depth Rule',
            dosage: 'Maintain 1 inch of RO / filtered water over pebbles',
            frequency: 'Top up every 4–5 days',
          },
          {
            plantType: 'Complete Bowl Refresh',
            dosage: 'Rinse pebbles & bowl with plain water (no soap)',
            frequency: 'Every 10–14 days',
          },
          {
            plantType: 'Light Placement',
            dosage: 'Bright indirect indoor light; zero harsh afternoon sun',
            frequency: 'Rotate bowl weekly',
          },
        ]
      : buildPlantDosageGuide(name, sunlight, water, placement),
    bestTime: indoreOnly
      ? 'Delivered fresh by our Indore clinic van across Vijay Nagar, Palasia, Saket, Bypass & 452xxx.'
      : 'Dispatched in ventilated coco-plug eco sleeves across India (3–5 days) & Same-Day in Indore.',
    illustration,
  };
}

export const TUPLE_RAMA_TULSI: RawPlantTuple = [
  'rama-tulsi',
  'Rama Tulsi (Green Holy Basil)',
  'रामा तुलसी',
  'Ocimum tenuiflorum',
  'Sacred & Vastu',
  80,
  '5" Terracotta Pot / Coco-Plug',
  'Morning Sun',
  'Daily Light',
  'Courtyard / East Balcony',
  ['Vastu', 'Medicinal', 'Edible', 'Pet Safe'],
  'sacred-tulsi',
  false,
  'tulsi holy basil rama green puja sacred courtyard tea',
  'Aromatic green-leaved auspicious Tulsi bred organically for Indian courtyards & daily herbal kadha',
];

export const TUPLE_LUCKY_BAMBOO_BOWL: RawPlantTuple = [
  'lucky-bamboo-glass-bowl',
  '3-Tier Healthy Lucky Bamboo in Glass Bowl (Indore Delivery)',
  'लकी बैंबू (कांच का बाउल)',
  'Dracaena sanderiana',
  'Sacred & Vastu',
  899,
  '6.5" Glass Bowl + Pebbles',
  'Bright Indirect',
  'Weekly',
  'Living Room / Study Desk',
  ['Vastu', 'Air Purifier', 'Low Care'],
  'lucky-bamboo',
  true,
  'lucky bamboo feng shui vastu glass bowl pebbles indoor indore',
  'Signature 3-tier auspicious arrangement rooted in RO-conditioned water with white river pebbles',
];

export const TUPLE_MEETHI_NEEM: RawPlantTuple = [
  'meethi-neem-kadi-patta',
  'Meethi Neem / Kadi Patta (Grafted Dwarf Curry Leaf)',
  'मीठी नीम / कड़ी पत्ता',
  'Murraya koenigii',
  'Kitchen & Spices',
  149,
  '5" Pot / Deep Root Pack',
  'Full Sun',
  'Every 2-3 Days',
  'Sunny Balcony / Terrace',
  ['Edible', 'Medicinal', 'Fragrant', 'Pet Safe'],
  'curry-leaf',
  false,
  'meethi neem kadi patta curry leaf tadka kitchen spice dwarf',
  'Fragrant desi dwarf Kadi Patta packed with deep taproots for daily fresh kitchen tadka',
];

export const TUPLE_MOTIA_MOGRA: RawPlantTuple = [
  'motia-mogra',
  'Motia Mogra (Fragrant Arabian Jasmine)',
  'मोतिया मोगरा',
  'Jasminum sambac',
  'Fragrant & Puja Flowers',
  129,
  '5" Budding Plant Pack',
  'Full Sun',
  'Every 2-3 Days',
  'Sunny Balcony / Terrace',
  ['Fragrant', 'Flowering', 'Vastu'],
  'jasmine-mogra',
  false,
  'mogra motia jasmine bela gajra fragrant white puja',
  'Classic intensely fragrant white evening blooms bred for lush gajras & puja garlands',
];

export const TUPLE_BRAHMA_KAMAL: RawPlantTuple = [
  'brahma-kamal-night-blooming',
  'Brahma Kamal (Night-Blooming Orchid Cactus)',
  'ब्रह्म कमल',
  'Epiphyllum oxypetalum',
  'Sacred & Vastu',
  139,
  '5" Rooted Cutting / Coco-Plug',
  'Bright Indirect',
  'Every 2-3 Days',
  'Balcony Shade / Terrace Corner',
  ['Vastu', 'Fragrant', 'Flowering'],
  'flowering-gulab',
  false,
  'brahma kamal epiphyllum oxypetalum night blooming sacred saussurea lotus succulent cactus',
  'Auspicious night-blooming home Brahma Kamal (Epiphyllum variety thriving in Indian balconies, unlike cold Himalayan peaks)',
];

export const TUPLE_LAXMI_KAMAL: RawPlantTuple = [
  'laxmi-kamal-succulent',
  'Laxmi Kamal (Sacred Vastu Rosette Succulent)',
  'लक्ष्मी कमल',
  'Graptopetalum bellum',
  'Sacred & Vastu',
  129,
  '4" Lotus Rosette Cup',
  'Morning Sun',
  'Weekly',
  'East Window / Puja Corner',
  ['Vastu', 'Low Care'],
  'succulent-jade',
  false,
  'laxmi kamal lakshmi lotus succulent rosette diwali dhanteras vastu',
  'Symmetric lotus-shaped prosperity succulent cherished for Dhanteras, Diwali gifting & effortless window corners',
];

export const SPOTLIGHT_PLANTS: Product[] = [
  TUPLE_LUCKY_BAMBOO_BOWL,
  TUPLE_RAMA_TULSI,
  TUPLE_MEETHI_NEEM,
  TUPLE_MOTIA_MOGRA,
  TUPLE_BRAHMA_KAMAL,
  TUPLE_LAXMI_KAMAL,
].map(hydratePlantTuple);
