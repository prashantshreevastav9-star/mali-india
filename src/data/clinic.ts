import type { SymptomDiagnosis } from '../types';

export const CLINIC_DIAGNOSES: SymptomDiagnosis[] = [
  {
    key: 'yellowing',
    label: 'Yellowing Leaves',
    sublabel: 'Lower leaf drop or pale veins',
    rootCause:
      'Most often triggered by overwatering leading to root oxygen stress, tap-water chlorine/salt buildup, or slow nitrogen & magnesium depletion in aging container soil.',
    homeAction:
      'Pause watering until the top 2 inches of soil feel dry to the touch. Gently loosen topsoil with a hand fork for root aeration, flush hard-water salts once with filtered water, and top-dress with microbe-rich organic compost.',
    warningNote:
      'Do not add chemical urea immediately—stressed roots burn easily when forced with synthetic salts.',
    recommendedProductId: 'vermicompost-neem-blend',
    bookingPreFill: 'Yellowing leaves / possible overwatering or nutrient deficiency',
  },
  {
    key: 'no-flowers',
    label: 'No Flowers or Fruits',
    sublabel: 'Lush leaves but zero buds',
    rootCause:
      'Excess shade (under 4 hours of direct sun for Rose, Hibiscus, or Tomato) or a nitrogen-heavy soil mix that keeps pushing green leaves while lacking potassium and phosphorus for bud initiation.',
    homeAction:
      'Shift flowering containers to a spot receiving 4–6 hours of gentle morning sun, pinch back leggy blind shoots cleanly above a 5-leaf node, and feed diluted Pure Sarso Khali (Mustard Cake) or Bone Meal every 15 days.',
    warningNote:
      'Avoid watering overhead onto open buds during dusk, which encourages bud-blight fungus.',
    recommendedProductId: 'sarso-khali-1kg',
    bookingPreFill: 'No flowers or fruit formation despite healthy green foliage',
  },
  {
    key: 'pests-fungus',
    label: 'Pests & White Fungus',
    sublabel: 'Mealybugs, aphids or sticky leaves',
    rootCause:
      'Cottony white mealybugs, aphids, or powdery mildew thrive when stagnant humidity meets weakened new shoots, often escorted up stems by garden ants farming sweet honeydew.',
    homeAction:
      'Wash off visible white clusters using a gentle plain-water jet in the morning. After sunset (never in harsh sun), thoroughly mist leaf undersides and stems with cold-pressed neem oil emulsified with mild soapnut water.',
    warningNote:
      'Keep treated plants isolated from healthy balcony neighbours for 7 days and repeat every 5 days for 3 cycles.',
    recommendedProductId: 'cold-pressed-neem-oil',
    bookingPreFill: 'White cottony pests (mealybugs), aphids, or powdery mildew',
  },
  {
    key: 'winter-indoor',
    label: 'Winter & Indoor Care',
    sublabel: 'Slow growth, brown tips or droop',
    rootCause:
      'Shorter daylight hours, chilly night drafts near windows, and lower indoor evaporation drastically reduce root uptake—making summer watering routines cause root rot and brown leaf tips.',
    homeAction:
      'Cut indoor watering frequency by 40–50%, wipe leaf dust monthly with a soft damp cloth to maximize low winter light absorption, and switch Lucky Bamboo or indoor containers exclusively to room-temperature RO water.',
    warningNote:
      'Pause heavy fertilizers during peak winter dormancy unless active new shoots are emerging.',
    recommendedProductId: 'lucky-bamboo-glass-bowl',
    bookingPreFill: 'Winter indoor plant dormancy, brown leaf tips, or Lucky Bamboo care',
  },
];
