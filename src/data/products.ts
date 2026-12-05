import type { Product, StoreCategory } from '../types';
import { INDIAN_PLANTS } from './indianPlants';

export const PRODUCT_CATEGORIES: StoreCategory[] = [
  'All',
  'Organic Khaad',
  'Desi Seeds & Microgreens',
  'Live Plants',
  'Tools & Pots',
];

export const APOTHECARY_INPUTS: Product[] = [
  {
    id: 'vermicompost-neem-blend',
    name: 'Mali India Pure Vermicompost & Neem Khali Blend (2 kg)',
    shortName: 'Vermicompost & Neem Khali (2 kg)',
    category: 'Organic Khaad',
    price: 299,
    unit: '2 kg Kraft Pouch',
    badge: 'Clinic Bestseller',
    tagline: 'Slow-release earthworm humus fortified with cold-pressed neem cake',
    description:
      'Sieved, odour-free black vermicompost blended at a balanced 80:20 ratio with pure neem khali (neem cake). Feeds beneficial soil microbes while naturally deterring root nematodes and fungus gnats in potted home gardens.',
    ingredients: [
      '80% Sun-cured Eisenia fetida Vermicompost (Cow dung & leaf litter base)',
      '20% Cold-pressed Neem Khali (Azadirachta indica kernel cake)',
      'Zero synthetic urea, DAP, or city sludge',
    ],
    dosageGuide: [
      {
        plantType: '6–8 inch Indoor & Foliage Pots',
        dosage: '100 g (approx. 2 handfuls)',
        frequency: 'Every 25 days',
      },
      {
        plantType: '10–14 inch Flowering & Vegetable Pots',
        dosage: '200–250 g mixed into top 2" soil',
        frequency: 'Every 20 days',
      },
      {
        plantType: 'New Potting Mix Preparation',
        dosage: '30% blend + 50% garden soil + 20% coco peat',
        frequency: 'At repotting',
      },
    ],
    bestTime: 'Early morning or late afternoon; water gently after top-dressing.',
    illustration: 'vermicompost',
  },
  {
    id: 'rose-gudhal-booster',
    name: 'Organic Rose & Gudhal Flowering Booster Kit',
    shortName: 'Rose & Gudhal Flowering Kit',
    category: 'Organic Khaad',
    price: 349,
    unit: '1.2 kg Twin Pouch Kit',
    badge: 'High Bloom Formula',
    tagline: 'Potash-rich banana peel, mustard cake & micronutrient blend for heavy buds',
    description:
      'Formulated specifically for Indian Gulab, Mogra, Aparajita, and Gudhal (Hibiscus) plants that stall in bud drop or produce tiny flowers. Encourages deep green foliage, thicker stems, and sustained seasonal blooming without chemical shock.',
    ingredients: [
      'Dehydrated Ripened Banana Peel Powder (Natural Potassium)',
      'Fermented Mustard Cake (Sarson Khali) Granules',
      'Rock Phosphate & Seaweed Humic Flakes',
      'Epsom Salt (Magnesium Sulfate) micro-sachet',
    ],
    dosageGuide: [
      {
        plantType: 'Gulab & Mogra (10–12 inch Pot)',
        dosage: '2 tbsp Booster + 1 tsp Neem Khali along rim',
        frequency: 'Every 15 days',
      },
      {
        plantType: 'Gudhal / Hibiscus Shrubs',
        dosage: '3 tbsp worked lightly into moist topsoil',
        frequency: 'Every 15–20 days',
      },
      {
        plantType: 'Liquid Tea Feed (Optional)',
        dosage: 'Soak 2 tbsp in 1 L water for 24 hrs, dilute 1:3',
        frequency: 'Monthly during peak bloom',
      },
    ],
    bestTime: 'Morning sunlight hours after light soil loosening (gudai).',
    illustration: 'rose-booster',
  },
  {
    id: 'microgreens-starter-kit',
    name: 'Balcony Microgreens Starter Kit (Coco Peat + Untreated Desi Seeds + Spray Bottle)',
    shortName: 'Balcony Microgreens Starter Kit',
    category: 'Desi Seeds & Microgreens',
    price: 499,
    unit: 'Complete 6-Harvest Box',
    badge: 'Zero-Soil Balcony Kit',
    tagline: 'Harvest fresh, pesticide-free Methi, Mustard, Radish & Mung greens in 7–9 days',
    description:
      'Designed for compact Indian apartment windowsills and balconies. Everything arrives pre-measured: low-EC washed coco peat bricks, 2 reusable breathable trays, a fine brass-nozzle misting bottle, and 4 packs of untreated open-pollinated desi seeds.',
    ingredients: [
      '4 Untreated Desi Seed Packs: Methi, Rai (Mustard), Mooli (Radish), Green Moong',
      '2 Low-EC Washed Coco Peat Disks (650 g total)',
      '2 BPA-Free Reusable Growing Trays with Drainage Mesh',
      '1 Fine-Mist 500 ml Amber Spray Bottle + 7-Day Printed Calendar',
    ],
    dosageGuide: [
      {
        plantType: 'Day 1: Tray Prep',
        dosage: 'Hydrate 1 coco peat block in 1.2 L water; spread 1.5 cm thick',
        frequency: 'Per batch',
      },
      {
        plantType: 'Days 1–3: Blackout Germination',
        dosage: 'Mist twice daily until sprouts reach 2 cm height',
        frequency: 'Morning & evening',
      },
      {
        plantType: 'Days 4–8: Harvest Window',
        dosage: 'Move to bright indirect light; snip just above root line',
        frequency: 'Harvest at 7–9 days',
      },
    ],
    bestTime: 'Sow in the evening so initial moisture holds cool overnight.',
    illustration: 'microgreens',
  },
  {
    id: 'cold-pressed-neem-oil',
    name: 'Cold-Pressed Pure Neem Oil Concentrate (250 ml)',
    shortName: 'Cold-Pressed Neem Oil (250 ml)',
    category: 'Organic Khaad',
    price: 249,
    unit: '250 ml Amber Glass Bottle',
    badge: '1500+ PPM Azadirachtin',
    tagline: 'Pure apothecary-grade foliar spray for mealybugs, aphids, whiteflies & mildew',
    description:
      'Extracted via gentle wooden cold-press (kachchi ghani) to preserve active azadirachtin—unlike heat-refined commercial oils that scorch leaves. Naturally disrupts pest feeding cycles on Tulsi, Hibiscus, Curry Leaf, and indoor foliage.',
    ingredients: [
      '100% Pure Cold-Pressed Neem Seed Kernel Oil (Azadirachta indica)',
      'Plant-derived Reetha (Soapnut) natural emulsifier included',
    ],
    dosageGuide: [
      {
        plantType: 'Preventive Leaf Shield',
        dosage: '3 ml Neem Oil + 2 ml natural liquid soap in 1 L water',
        frequency: 'Once every 14 days',
      },
      {
        plantType: 'Active Mealybug / Aphid Infestation',
        dosage: '5 ml Neem Oil + 3 ml emulsifier in 1 L lukewarm water',
        frequency: 'Every 5 days (3 cycles)',
      },
      {
        plantType: 'Soil Drench for Fungus Gnats',
        dosage: '5 ml per 1 L water poured lightly at soil surface',
        frequency: 'Once every 21 days',
      },
    ],
    bestTime: 'Strictly after sunset (6 PM+) so morning sun does not burn oiled leaves.',
    illustration: 'neem-oil',
  },
  {
    id: 'bone-meal-wood-ash',
    name: 'Organic Bone Meal & Wood Ash Root Tonic (1 kg)',
    shortName: 'Bone Meal & Wood Ash Tonic (1 kg)',
    category: 'Organic Khaad',
    price: 279,
    unit: '1 kg Sealed Pouch',
    badge: 'Root & Fruiting Aid',
    tagline: 'Slow phosphorus, calcium & potash boost for sturdy roots, lemons & vegetables',
    description:
      'Steamed organic bone meal paired with finely sieved hardwood ash (lakdi ki rakh). Strengthens root architecture during repotting, corrects blossom-end rot in tomatoes and chillies, and supports fruiting in Nimbu and Guava pots.',
    ingredients: [
      '75% Steamed & Sterilized Organic Bone Meal (Calcium & Phosphorus)',
      '25% Sieved Hardwood Ash (Natural Potassium & trace minerals)',
    ],
    dosageGuide: [
      {
        plantType: 'Potted Tomato, Chilli & Brinjal',
        dosage: '1.5 tbsp mixed in soil before flowering',
        frequency: 'Every 30 days',
      },
      {
        plantType: 'Nimbu / Citrus & Fruit Containers',
        dosage: '50–75 g forked gently into feeder root zone',
        frequency: 'Every 45 days',
      },
      {
        plantType: 'Bulb & Tuber Plants (Lily, Rajnigandha)',
        dosage: '1 tbsp at bottom soil layer during planting',
        frequency: 'Per season',
      },
    ],
    bestTime: 'Apply prior to watering; avoid applying directly onto wet foliage.',
    illustration: 'bone-meal',
  },
  {
    id: 'coco-peat-1kg-brick',
    name: 'Mali India Washed Low-EC Coco Peat Brick (1 kg — Expands to ~15 L)',
    shortName: 'Washed Coco Peat Brick (1 kg)',
    category: 'Organic Khaad',
    price: 99,
    unit: '1 kg Brick (Expands to 12–15 L)',
    badge: 'Low-EC Washed Fiber',
    tagline:
      'Yes, it expands in water! Soak this 1 kg compressed coir brick in 5 L water for 15–20 mins to get ~15 L (~5 kg) fluffy potting medium',
    description:
      'Triple-washed, low-EC (< 0.5 mS/cm) compressed coconut husk brick that holds moisture without turning muddy or suffocating roots. Soaking is the magic step: place the dry 1 kg block in a tub with 4.5–5 litres of clean water and wait 15–20 minutes—it swells up into 12–15 litres of soft, airy coco peat (enough for 5–6 medium 8-inch pots). Zero sea-salt burn, zero weed seeds.',
    ingredients: [
      '100% Pure Triple-Washed Low-EC Coconut Coir Pith (Cocos nucifera husk fiber)',
      'Salt-free buffered pH 5.8–6.5 for gentle root & seedling growth',
      'Zero sand fillers, chemical binders, or fungus spores',
    ],
    dosageGuide: [
      {
        plantType: 'Step 1: Water Soaking (Expansion)',
        dosage: 'Place 1 kg brick in a 20 L bucket + pour 4.5–5 L clean water evenly',
        frequency: 'Soak 15–20 mins & fluff',
      },
      {
        plantType: 'Balcony Potting Soil Mix',
        dosage: '30% Fluffed Coco Peat + 40% Garden Soil + 30% Vermicompost Blend',
        frequency: 'During potting / repotting',
      },
      {
        plantType: 'Seed Starting & Microgreens',
        dosage: '50% Fluffed Coco Peat + 50% Sieved Vermicompost (squeeze excess water)',
        frequency: 'Per sowing tray',
      },
    ],
    bestTime:
      'Always soak and fluff the brick first, squeeze excess dripping water, then blend with soil & vermicompost.',
    illustration: 'vermicompost',
  },
  {
    id: 'coco-peat-5kg-block',
    name: 'Mali India Terrace Bulk Coco Peat Block (5 kg — Expands to ~75 L)',
    shortName: 'Terrace Coco Peat Block (5 kg)',
    category: 'Organic Khaad',
    price: 299,
    unit: '5 kg Bulk Block (Expands to 70–75 L)',
    badge: 'Terrace Value Pack',
    tagline:
      'Terrace gardener pack: soak in 22–25 L water for 20–30 mins to fluff up into ~75 L (~25 kg) lightweight potting medium',
    description:
      'Built for terrace gardens and balconies where heavy wet mud strains slab weight. Drop this compact 5 kg compressed coir block into a big tub with 22–25 litres of water for 20–30 minutes—as the fibers hydrate, it expands over 5× into 70–75 litres of breathable, spongy coco peat (fills roughly 25–30 standard 8-inch pots). Prevents summer heat drying in Madhya Pradesh & Indian summers while staying clean indoors.',
    ingredients: [
      '100% Sun-Dried Low-EC (< 0.5 mS/cm) Compressed Coco Coir Block (5 kg net)',
      'Retains up to 8× its dry weight in moisture while keeping air pockets open',
      '100% Biodegradable, termite-resistant & odourless fiber',
    ],
    dosageGuide: [
      {
        plantType: 'Step 1: Full Block Expansion',
        dosage: 'Soak 5 kg block in a large tub/drum with 22–25 L clean water',
        frequency: 'Wait 20–30 mins & break apart',
      },
      {
        plantType: 'Terrace Vegetables & Fruit Drums',
        dosage: '35% Coco Peat + 35% Garden Soil + 30% Vermicompost & Neem Blend',
        frequency: 'New drum / grow-bag setup',
      },
      {
        plantType: 'Summer Mulch Top-Layer',
        dosage: 'Spread 1" moist coco peat layer over pot topsoil to stop heat baking',
        frequency: 'April–June heat wave care',
      },
    ],
    bestTime:
      'Hydrate in a large tub or break pieces with a garden trowel first if you only need half the block at once.',
    illustration: 'vermicompost',
  },
  {
    id: 'desi-vegetable-seed-pack',
    name: 'Desi Kitchen Garden Vegetable Seed Pack (Lauki, Bhindi, Tomato, Chilli, Palak)',
    shortName: 'Desi Vegetable Seed Pack (5 Vars)',
    category: 'Desi Seeds & Microgreens',
    price: 199,
    unit: '5 Heritage Seed Envelopes',
    badge: 'Open-Pollinated Desi',
    tagline: 'High-germination heirloom seeds bred for Indian balcony grow-bags & terraces',
    description:
      'Non-GMO, non-hybrid desi seeds saved from chemical-free farms around Malwa. Unlike F1 hybrids, you can save seeds from your own harvest next season. Ideal for 12–18 inch terrace grow bags and sunny balconies.',
    ingredients: [
      'Lauki (Bottle Gourd) — 15 seeds',
      'Bhindi (Desi Okra) — 35 seeds',
      'Desi Cherry-Plum Tomato — 45 seeds',
      'Tej Hari Mirch (Green Chilli) — 45 seeds',
      'All-Season Palak (Spinach) — 120 seeds',
    ],
    dosageGuide: [
      {
        plantType: 'Pre-Soaking (Lauki & Bhindi)',
        dosage: 'Soak seeds in plain room-temp water for 8 hours',
        frequency: 'Before sowing',
      },
      {
        plantType: 'Grow-Bag Depth',
        dosage: 'Palak: 8" bag | Tomato/Chilli/Bhindi: 12" | Lauki: 18"',
        frequency: 'Sow at 2× seed thickness depth',
      },
      {
        plantType: 'Germination Window',
        dosage: 'Keep topsoil lightly damp (never soggy) until first true leaves',
        frequency: '4–10 days depending on crop',
      },
    ],
    bestTime: 'Sow in morning or late evening; Palak & Tomato thrive best in mild sun.',
    illustration: 'desi-seeds',
  },
  {
    id: 'stainless-pruning-shears',
    name: 'Precision Stainless Steel Garden Pruning Shears',
    shortName: 'Precision Pruning Shears',
    category: 'Tools & Pots',
    price: 399,
    unit: '1 Ergonomic Shear + Safety Lock',
    badge: 'Clean Clinic Cuts',
    tagline: 'Bypass-blade stainless steel pruner for clean stem cuts without bark bruising',
    description:
      'Dull household scissors crush plant vascular tissue and invite fungal rot. These lightweight, razor-ground stainless bypass shears make crisp 45-degree cuts on Gulab, Tulsi, curry leaf stems, and micro-branches, with an effortless thumb safety lock.',
    ingredients: [
      'Heat-treated Japanese-grade Stainless Steel Bypass Blades',
      'Non-slip Matte Forest-Olive Ergonomic Grip',
      'Spring-assisted rebound + One-hand thumb lock',
    ],
    dosageGuide: [
      {
        plantType: 'Deadheading & Soft Stems',
        dosage: 'Snip 1 cm above an outward-facing leaf node at 45°',
        frequency: 'Weekly maintenance',
      },
      {
        plantType: 'Diseased / Fungal Branch Removal',
        dosage: 'Sanitize blades with rubbing alcohol or neem mist between plants',
        frequency: 'Before & after every sick plant',
      },
      {
        plantType: 'Blade Care',
        dosage: 'Wipe dry and rub 1 drop of mustard/neem oil on pivot spring',
        frequency: 'Once a month',
      },
    ],
    bestTime: 'Prune early morning when stems are turgid and sap heals quickly.',
    illustration: 'pruning-shears',
  },
];

const luckyBambooItem = INDIAN_PLANTS.find((p) => p.id === 'lucky-bamboo-glass-bowl');
const tulsiItem = INDIAN_PLANTS.find((p) => p.id === 'rama-tulsi');
const kadiPattaItem = INDIAN_PLANTS.find((p) => p.id === 'meethi-neem-kadi-patta');
const mograItem = INDIAN_PLANTS.find((p) => p.id === 'motia-mogra');

export const FEATURED_STORE_PRODUCTS: Product[] = [
  ...APOTHECARY_INPUTS,
  ...(luckyBambooItem ? [luckyBambooItem] : []),
  ...(tulsiItem ? [tulsiItem] : []),
  ...(kadiPattaItem ? [kadiPattaItem] : []),
  ...(mograItem ? [mograItem] : []),
];

// Full unified catalog (9 apothecary inputs + 176 Indian live plants = 185 items)
export const PRODUCTS: Product[] = [...APOTHECARY_INPUTS, ...INDIAN_PLANTS];
