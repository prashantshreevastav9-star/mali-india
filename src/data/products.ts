import type { Product, StoreCategory } from '../types';
import { INDIAN_PLANTS } from './indianPlants';

export const PRODUCT_CATEGORIES: StoreCategory[] = [
  'All',
  'Combo Packs',
  'Organic Khaad',
  'Live Plants',
];

export const APOTHECARY_INPUTS: Product[] = [
  {
    id: 'vermicompost-neem-blend',
    name: 'Mali India Pure Vermicompost (1 kg Pouch)',
    shortName: 'Pure Vermicompost (1 kg)',
    category: 'Organic Khaad',
    price: 149,
    unit: '1 kg Sealed Pouch',
    badge: 'Clinic Bestseller',
    tagline: 'Fine-sieved, odour-free pure cow-dung earthworm humus without black dye or sludge',
    description:
      'Sun-cured, fine-sieved pure Eisenia fetida vermicompost rich in natural NPK, humic acids, and living soil microbes. Prepared without charcoal black dye, sawdust, or municipal sludge as base nutrition for Tulsi, indoor plants, roses, and balcony vegetables.',
    ingredients: [
      '100% Pure Sun-Cured Cow-Dung & Leaf-Litter Vermicompost (Eisenia fetida)',
      'Naturally rich in Humic Acid, Nitrogen, Phosphorus, Potash & beneficial microbes',
      'Zero synthetic urea, DAP, charcoal black dye, or city sludge',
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
        dosage: '30% Vermicompost + 50% Garden Soil + 20% Coco Peat',
        frequency: 'At repotting',
      },
    ],
    bestTime: 'Early morning or late afternoon; water gently after top-dressing.',
    illustration: 'vermicompost',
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
    name: 'Mali India Steamed Organic Bone Meal (1 kg Pouch)',
    shortName: 'Organic Bone Meal (1 kg)',
    category: 'Organic Khaad',
    price: 249,
    unit: '1 kg Sealed Pouch',
    badge: 'Root & Fruiting Aid',
    tagline: 'Sterilized slow-release Phosphorus & Calcium for deep roots, Roses, Lemons & Bulbs',
    description:
      'Steamed, low-odour coarse organic bone meal packed with slow-release Phosphorus (P) and bio-available Calcium (Ca). Builds sturdy white feeder roots during repotting, prevents fruit & blossom-end drop in Nimbu/Tomato, and boosts Adenium & Rose blooming.',
    ingredients: [
      '100% Steam-Sterilized Pure Organic Bone Meal Granules',
      'Natural Slow-Release Phosphorus (~15–20% P₂O₅) & Calcium',
    ],
    dosageGuide: [
      {
        plantType: 'Rose, Bulb & Flowering Pots (6–12")',
        dosage: '1.5–2 tbsp buried 1" into topsoil',
        frequency: 'Every 40–45 days',
      },
      {
        plantType: 'Nimbu / Citrus & Fruit Drums',
        dosage: '60–80 g forked gently into feeder root zone',
        frequency: 'Every 45 days',
      },
      {
        plantType: 'Repotting & New Saplings',
        dosage: '2 tbsp (30 g) mixed into lower potting soil',
        frequency: 'At planting',
      },
    ],
    bestTime: 'Mix 1 inch below topsoil and water lightly; store sealed away from pets.',
    illustration: 'bone-meal',
  },
  {
    id: 'neem-khali-1kg',
    name: 'Mali India Pure Cold-Pressed Neem Khali (1 kg Pouch)',
    shortName: 'Pure Neem Khali (1 kg)',
    category: 'Organic Khaad',
    price: 149,
    unit: '1 kg Sealed Pouch',
    badge: 'Cold-Pressed Soil Shield',
    tagline: 'Natural neem kernel cake that blocks root nematodes, fungus gnats, termites & soil rot',
    description:
      'Nutrient-dense organic cake left after cold-pressing fresh Neem seed kernels (Azadirachta indica). Slowly releases organic Nitrogen while creating an anti-fungal, pest-repelling barrier in pot soil against fungus gnats, root-knot nematodes, white grubs, and termites.',
    ingredients: [
      '100% Pure Cold-Pressed Azadirachta indica Seed Kernel Cake',
      'Retains natural active Azadirachtin & beneficial bitter limonoids',
      'Zero sawdust, sand, or chemical filler dilution',
    ],
    dosageGuide: [
      {
        plantType: '6–10 inch Indoor & Balcony Pots',
        dosage: '1–2 tbsp (25 g) mixed lightly into top 1" soil',
        frequency: 'Every 30 days',
      },
      {
        plantType: '12–16 inch Roses, Hibiscus & Veggies',
        dosage: '40–50 g worked along inner pot rim',
        frequency: 'Every 25 days',
      },
      {
        plantType: 'New Potting Mix Anti-Fungus Mix',
        dosage: '100 g Neem Khali per 5 kg potting soil',
        frequency: 'Before planting',
      },
    ],
    bestTime: 'Mix into moist soil in morning or evening; natural earthy neem scent fades in 48 hours.',
    illustration: 'neem-oil',
  },
  {
    id: 'sarso-khali-1kg',
    name: 'Mali India Pure Sarso Khali — Mustard Cake (1 kg Pouch)',
    shortName: 'Pure Sarso Khali (1 kg)',
    category: 'Organic Khaad',
    price: 249,
    unit: '1 kg Sealed Pouch',
    badge: 'High-Bloom Mustard Cake',
    tagline: 'Heavy flowering organic NPK & micronutrient booster for Gulab, Gudhal, Winter Blooms & Veggies',
    description:
      'Cold-pressed mustard oilseed cake flakes (4-1-1 natural NPK + micronutrients) prized by Indian gardeners for explosive bud formation. Ideal for brewing diluted 48-hour liquid fertilizer tea for Gulab, Gudhal, Mogra, Petunia, Chrysanthemum, and fruiting vegetables.',
    ingredients: [
      '100% Pure Cold-Pressed Indian Mustard Seed Oilcake Flakes (Brassica)',
      'Rich in organic Nitrogen, Phosphorus, Potash, Sulfur & natural amino proteins',
      'Zero urea, zero synthetic colour additives',
    ],
    dosageGuide: [
      {
        plantType: '48-Hr Liquid Tea (RECOMMENDED)',
        dosage: 'Soak 100 g in 1 L water 2–3 days; DILUTE 1 cup tea into 5 cups plain water',
        frequency: 'Every 15–20 days',
      },
      {
        plantType: 'Winter Dry Top-Dressing (Oct–Mar)',
        dosage: '1 tbsp powdered flake 1" deep along rim (keep away from stem)',
        frequency: 'Once a month',
      },
    ],
    bestTime: 'Strictly dilute liquid tea 1:5 and apply only to moist soil in mild morning light; reduce frequency in peak May–June heat.',
    illustration: 'rose-booster',
  },
  {
    id: 'epsom-salt-1kg',
    name: 'Mali India Garden Epsom Salt — MgSO₄ Crystals (1 kg Pouch)',
    shortName: 'Garden Epsom Salt (1 kg)',
    category: 'Organic Khaad',
    price: 199,
    unit: '1 kg Sealed Pouch',
    badge: 'Horticultural MgSO₄',
    tagline: '100% water-soluble Magnesium & Sulfur to fix leaf yellowing, boost chlorophyll & stop transplant shock',
    description:
      'Horticultural-grade Magnesium Sulfate (MgSO₄·7H₂O) sparkling crystals that rapidly restore rich green chlorophyll in yellowing leaves, prevent root stress right after repotting, and improve sweetness & bud brightness in Roses, Chillies, Citrus, and Tomatoes.',
    ingredients: [
      '100% Soluble Horticultural-Grade Magnesium Sulfate Heptahydrate (MgSO₄·7H₂O)',
      '~9.8% Bio-available Magnesium & ~12.9% Sulfur',
      'Strictly for plant & gardening care only (not for food/consumption)',
    ],
    dosageGuide: [
      {
        plantType: 'Foliar Leaf Spray (Fastest Action)',
        dosage: 'Dissolve 1 tsp (5 g) in 1 L clean water; spray leaves at dusk',
        frequency: 'Every 20–30 days',
      },
      {
        plantType: 'Transplant / Repotting Soil Drench',
        dosage: '1 tbsp (15 g) in 2 L water poured gently around root zone',
        frequency: 'At repotting / Monthly',
      },
      {
        plantType: 'Roses, Mirch & Tomatoes',
        dosage: '1 tsp sprinkled lightly on rim, then water deeply',
        frequency: 'Once a month',
      },
    ],
    bestTime: 'Spray strictly after sunset (never in hot sun) and keep pouch tightly sealed against monsoon humidity.',
    illustration: 'rose-booster',
  },
  {
    id: 'chiti-powder-1kg',
    name: 'Mali India Garden Chiti Powder — Ant & Crawler Shield (1 kg Pouch)',
    shortName: 'Garden Chiti Powder (1 kg)',
    category: 'Organic Khaad',
    price: 149,
    unit: '1 kg Sealed Pouch',
    badge: 'Pot & Terrace Ant Shield',
    tagline: 'Effective garden perimeter, pot-rim & terrace ant control powder to protect roots and stop mealybug-farming ants',
    description:
      'Formulated for home terraces, balcony railings, and pot outer rims where red or black ants nest inside soil or farm sap-sucking mealybugs and aphids up Hibiscus and Tulsi stems. Forms a fast perimeter barrier around pots, grow bags, and garden corners.',
    ingredients: [
      'Fine Garden Ant & Crawler Barrier Powder (1 kg Sealed Pouch)',
      'Designed specifically for pot rims, terrace trails, corners & non-edible garden boundaries',
      'Safety Notice: External garden soil & pot-rim use only — keep away from children, pets & kitchen food',
    ],
    dosageGuide: [
      {
        plantType: 'Pot Rim & Balcony Ant Trails',
        dosage: 'Dust a thin continuous protective ring around pot bases & wall cracks',
        frequency: 'Reapply after rain / mopping',
      },
      {
        plantType: 'In-Soil Anthill / Nest Treatment',
        dosage: '1–2 tsp dusted lightly on active ant mounds along outer pot edge',
        frequency: 'As needed until clear',
      },
    ],
    bestTime: 'Apply on dry soil/surfaces when calm; keep children and pets away from treated rims and wash hands thoroughly after dusting.',
    illustration: 'neem-oil',
  },
  {
    id: 'coco-peat-1kg-brick',
    name: 'Mali India Washed Low-EC Coco Peat Brick (1 kg — Expands to ~15 L)',
    shortName: 'Washed Coco Peat Brick (1 kg)',
    category: 'Organic Khaad',
    price: 149,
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
        plantType: 'Seedlings & Nursery Trays',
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
    price: 399,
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
];

const luckyBambooItem = INDIAN_PLANTS.find((p) => p.id === 'lucky-bamboo-glass-bowl');
const tulsiItem = INDIAN_PLANTS.find((p) => p.id === 'rama-tulsi');
const kadiPattaItem = INDIAN_PLANTS.find((p) => p.id === 'meethi-neem-kadi-patta');
const mograItem = INDIAN_PLANTS.find((p) => p.id === 'motia-mogra');

export const COMBO_PACKS: Product[] = [
  {
    id: 'combo-money-plant-indoor',
    name: 'Money Plant, Tulsi & Indoor Leaf Revival Combo (4-in-1 Kit)',
    shortName: 'Indoor & Money Plant Revival Kit (4 Packs)',
    hindiName: 'मनी प्लांट व इनडोर पौधे बचाव कॉम्बो (4 पैक)',
    category: 'Combo Packs',
    price: 699,
    compareAtPrice: 746,
    unit: '4 Packs (~3.9 kg)',
    badge: 'Save ₹47 • Free Ship',
    tagline:
      'Complete 4-step indoor revival stack: Cold-Pressed Neem Oil 250 ml + Vermicompost 1 kg + Neem Khali 1 kg + Epsom Salt 1 kg (MRP ₹746 → ₹699 + Free Shipping)',
    illustration: 'neem-oil',
    indoreOnly: false,
    isLivePlant: false,
    tags: ['Air Purifier', 'Low Care', 'Pet Safe'],
    description:
      'Built for pothos (money plant), Tulsi, Jade, Spider Plant, and indoor palms suffering from yellowing leaves, white mealybugs, or fungus gnats. Includes all four verified Mali India essentials at ₹47 off individual MRP and unlocks All-India FREE Shipping right out of the box.',
    ingredients: [
      'Cold-Pressed Neem Oil 250 ml + Reetha (MRP ₹249) — 1500+ PPM Azadirachtin wipeout for mealybugs & aphids',
      'Pure Vermicompost 1 kg (MRP ₹149) — fine, odor-free, city-sludge-free earthworm nutrition',
      'Pure Cold-Pressed Neem Khali 1 kg (MRP ₹149) — blocks indoor pot fungus gnats & root larvae',
      'Garden Epsom Salt 1 kg (MRP ₹199) — pure MgSO4 crystals reviving faded or yellowing indoor foliage',
      'Total Individual MRP: ₹746 → Combo Price: ₹699 (Save ₹47 + All-India FREE Shipping!)',
    ],
    dosageGuide: [
      {
        plantType: 'Step 1: Monthly Soil Food',
        dosage: 'Scratch 100 g Vermicompost + 2 tbsp Neem Khali gently into top 2" pot soil & water',
        frequency: 'Every 20 days',
      },
      {
        plantType: 'Step 2: Deep Green Foliage',
        dosage: 'Dissolve 1 tsp Epsom Salt in 1 L water; soil drench or evening foliage mist',
        frequency: 'Every 15 days',
      },
      {
        plantType: 'Step 3: Mealybug & Gnat Shield',
        dosage: 'Shake 5 ml Neem Oil + 2 ml Reetha in 1 L water; spray stem joints & under leaves after 6 PM',
        frequency: 'Every 10–14 days (sunset)',
      },
    ],
    bestTime:
      'Odor-free indoor formula serving 10–12 pots for 3+ months — ships Pan-India FREE (₹699 threshold met!).',
  },
  {
    id: 'combo-gulab-gudhal-bloom',
    name: 'Gulab, Gudhal & Mogra Heavy Flowering Combo (4 kg Kit)',
    shortName: 'Heavy Flowering Booster Kit (4 kg)',
    hindiName: 'गुलाब, गुड़हल व मोगरा भरपूर फूल कॉम्बो (4 किग्रा)',
    category: 'Combo Packs',
    price: 749,
    compareAtPrice: 846,
    isPopular: true,
    unit: '4 × 1 kg (4 kg)',
    badge: 'Save ₹97 • Free Ship',
    tagline:
      'Pro bloom stack stopping bud drop: Sarso Khali 1 kg + Bone Meal 1 kg + Epsom Salt 1 kg + Vermicompost 1 kg (MRP ₹846 → ₹749 + Free Shipping)',
    illustration: 'rose-booster',
    indoreOnly: false,
    isLivePlant: false,
    tags: ['Flowering', 'Fragrant'],
    description:
      'Our #1 seller for Rose, Hibiscus (Gudhal), Jasmine (Mogra), Aparajita, and fruiting pots stuck on green leaves without buds. Combines fast-acting 4-1-1 Sarso Khali liquid tea with slow-release Bone Meal phosphorus/calcium, Epsom Salt petal color, and rich Vermicompost.',
    ingredients: [
      'Pure Sarso Khali 1 kg (MRP ₹249) — 4-1-1 cold-pressed mustard flakes for 48-hr fermented bloom tea',
      'Steam-Sterilized Bone Meal 1 kg (MRP ₹249) — slow-release phosphorus & calcium stopping flower bud drop',
      'Garden Epsom Salt 1 kg (MRP ₹199) — boosts chlorophyll uptake & richer flower size/colour',
      'Pure Vermicompost 1 kg (MRP ₹149) — beneficial microbes unlocking soil nutrients around roots',
      'Total Individual MRP: ₹846 → Combo Price: ₹749 (Save ₹97 + All-India FREE Shipping!)',
    ],
    dosageGuide: [
      {
        plantType: 'Sarso Liquid Bloom Tea',
        dosage: 'Soak 50 g Sarso Khali in 1 L water for 48 hrs; dilute 1:5 and pour near damp root zone',
        frequency: 'Every 15 days',
      },
      {
        plantType: 'Bone Meal Root & Bud Lock',
        dosage: 'Blend 2 tbsp Bone Meal + 1 handful Vermicompost into top 2" soil after light gudai',
        frequency: 'Once every 30 days',
      },
      {
        plantType: 'Epsom Petal & Bud Foliar',
        dosage: 'Dissolve 1 tsp Epsom Salt in 1 L water; mist foliage at dusk when buds start forming',
        frequency: 'Every 15 days (evening)',
      },
    ],
    bestTime:
      'Apply in early morning or after 5 PM on moist soil; reduce Sarso tea concentration during peak May–June afternoon heat.',
  },
  {
    id: 'combo-pest-ant-shield',
    name: 'Chiti, Mealybug & Root Fungus Rescue Combo (3-Pack Shield)',
    shortName: 'Pest, Ant & Mealybug Rescue Kit',
    hindiName: 'चींटी, मिलीबग व फंगस सुरक्षा कॉम्बो (3 पैक)',
    category: 'Combo Packs',
    price: 499,
    compareAtPrice: 547,
    unit: '2 × 1 kg + 250 ml',
    badge: 'Save ₹48 • Kit',
    tagline:
      'Break the ant-to-mealybug cycle permanently: Cold-Pressed Neem Oil 250 ml + Neem Khali 1 kg + Chiti Powder 1 kg (MRP ₹547 → ₹499)',
    illustration: 'neem-oil',
    indoreOnly: false,
    isLivePlant: false,
    tags: ['Low Care', 'Pet Safe'],
    description:
      'Ants carry and farm white mealybugs up your Hibiscus and Curry Leaf stems — spraying oil alone fails if ants keep returning. This targeted 3-layer kit breaks the cycle: Chiti Powder seals pot rims, Neem Oil melts mealybugs on leaves, and Neem Khali sterilizes soil larvae.',
    ingredients: [
      'Cold-Pressed Neem Oil 250 ml + Reetha (MRP ₹249) — pure Azadirachtin emulsion eliminating white mealybugs & aphids',
      'Pure Cold-Pressed Neem Khali 1 kg (MRP ₹149) — deters soil termites, nematodes & root-rot fungus gnats',
      'Garden Chiti Powder 1 kg (MRP ₹149) — strong dry balcony & outer pot-rim barrier stopping red/black ants',
      'Total Individual MRP: ₹547 → Combo Price: ₹499 (Save ₹48 • Add any ₹200+ item for FREE Shipping!)',
    ],
    dosageGuide: [
      {
        plantType: 'Step 1: Pot-Rim Ant Barrier',
        dosage: 'Dust a continuous dry ring of Chiti Powder around pot base, stand & balcony edges (external use only)',
        frequency: 'Reapply after rain or floor wash',
      },
      {
        plantType: 'Step 2: Leaf & Stem Wash',
        dosage: 'Emulsify 5 ml Neem Oil + 2 ml Reetha in 1 L warm water; drench mealybug clusters at dusk',
        frequency: 'Days 1, 5 & 12 (6 PM+)',
      },
      {
        plantType: 'Step 3: Soil Larvae Shield',
        dosage: 'Turn 1–2 tbsp Neem Khali into top 2" pot soil to stop subterranean ants & fungus gnats',
        frequency: 'Every 20–25 days',
      },
    ],
    bestTime:
      'Always spray Neem Oil after sunset (6 PM+) to protect pollinators & prevent sunburn; keep Chiti Powder dry and out of reach of children/pets.',
  },
  {
    id: 'combo-terrace-potting-pro',
    name: 'Terrace Garden 8 kg Pro Potting Mix Combo (5 kg Block + 3 kg Khaad)',
    shortName: 'Terrace 8 kg Pro Potting Mix Kit',
    hindiName: 'छत बगीचा 8 किग्रा पॉटिंग मिक्स कॉम्बो (75L + खाद)',
    category: 'Combo Packs',
    price: 849,
    compareAtPrice: 946,
    unit: '8 kg (75L + 3 kg)',
    badge: 'Save ₹97 • 8 kg',
    tagline:
      'Fills 25–30 grow-bags lightly: 5 kg Coco Peat (expands to ~75 L!) + Vermicompost + Neem Khali + Bone Meal (MRP ₹946 → ₹849 + Free Ship)',
    illustration: 'vermicompost',
    indoreOnly: false,
    isLivePlant: false,
    tags: ['Edible', 'Flowering', 'Low Care'],
    description:
      'Designed for new terrace gardens, grow-bags, and monsoon/spring repotting marathons. One triple-washed 5 kg Coco Peat block hydrates in 25 L water into ~75 Litres (~25 kg) of fluffy root-aerating coir — paired with Vermicompost, Neem Khali & Bone Meal so every pot thrives from day one.',
    ingredients: [
      'Terrace Bulk Coco Peat Block 5 kg (MRP ₹399) — washed Low-EC coir expanding 5x+ into ~75 L medium',
      'Pure Vermicompost 1 kg (MRP ₹149) — living black organic humus for balanced initial nutrition',
      'Pure Cold-Pressed Neem Khali 1 kg (MRP ₹149) — organic root guard keeping potting mixes pest-free',
      'Steam-Sterilized Bone Meal 1 kg (MRP ₹249) — deep phosphorus & calcium boost for sturdy vegetable/flower roots',
      'Total Individual MRP: ₹946 → Combo Price: ₹849 (Save ₹97 + Heavy Parcel All-India FREE Shipping!)',
    ],
    dosageGuide: [
      {
        plantType: 'Step 1: Expand Coir Block',
        dosage: 'Soak 5 kg Coco Peat Block in a large tub with 22–25 L clean water for 25 mins until fully fluffy (~75 L)',
        frequency: 'Before mixing pots',
      },
      {
        plantType: 'Step 2: 25-Pot Base Recipe',
        dosage: 'Combine 35% hydrated Coco Peat + 35% garden soil + 30% Vermicompost with Neem Khali & Bone Meal',
        frequency: 'New terrace pots / grow-bags',
      },
      {
        plantType: 'Step 3: Summer Root Mulch',
        dosage: 'Spread a 1" cool layer of wet Coco Peat over existing pot tops in peak Indian summer heat',
        frequency: 'April–June protection',
      },
    ],
    bestTime:
      'Squeeze out excess dripping water after soaking Coco Peat so roots breathe cleanly; break off smaller dry chunks if potting fewer trays at a time.',
  },
];

export const FEATURED_STORE_PRODUCTS: Product[] = [
  ...COMBO_PACKS,
  ...APOTHECARY_INPUTS,
  ...(luckyBambooItem ? [luckyBambooItem] : []),
  ...(tulsiItem ? [tulsiItem] : []),
  ...(kadiPattaItem ? [kadiPattaItem] : []),
  ...(mograItem ? [mograItem] : []),
];

// Full unified catalog (4 combo packs + 9 apothecary inputs + 177 Indian live plants = 190 items)
export const PRODUCTS: Product[] = [...COMBO_PACKS, ...APOTHECARY_INPUTS, ...INDIAN_PLANTS];
