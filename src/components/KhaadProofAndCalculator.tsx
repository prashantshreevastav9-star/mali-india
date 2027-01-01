import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Droplets,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { CORE_PRODUCTS as PRODUCTS } from '../data/coreProducts';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import type { AppRoute, Product } from '../types';
import { formatINR } from '../utils/format';

interface KhaadProofAndCalculatorProps {
  onAddToCart: (product: Product) => void;
  onNavigate?: (route: AppRoute) => void;
  showStoreButton?: boolean;
}

type PotSizeId = '6' | '10' | '14' | '18';
type ProofStepId = 'water' | 'touch' | 'roots';

interface PotPreset {
  id: PotSizeId;
  gramsPerPotMonthly: number;
  label: Record<Language, string>;
}

const POT_PRESETS: PotPreset[] = [
  {
    id: '6',
    gramsPerPotMonthly: 150,
    label: {
      en: '6" Desk Pot',
      hi: '6" टेबल पॉट',
      hinglish: '6" Desk Pot',
    },
  },
  {
    id: '10',
    gramsPerPotMonthly: 400,
    label: {
      en: '10" Balcony Pot',
      hi: '10" बालकनी गमला',
      hinglish: '10" Balcony Gamla',
    },
  },
  {
    id: '14',
    gramsPerPotMonthly: 900,
    label: {
      en: '14" Big Planter',
      hi: '14" बड़ा गमला',
      hinglish: '14" Bada Gamla',
    },
  },
  {
    id: '18',
    gramsPerPotMonthly: 1800,
    label: {
      en: '18" Fruit Drum',
      hi: '18" फल ड्रम',
      hinglish: '18" Fruit Drum',
    },
  },
];

const COPY: Record<
  Language,
  {
    proofEyebrow: string;
    proofTitle: string;
    proofSub: string;
    realTitle: string;
    fakeTitle: string;
    steps: { id: ProofStepId; label: string; real: string; fake: string }[];
    calcEyebrow: string;
    calcTitle: string;
    calcSub: string;
    potSizeLabel: string;
    potCountLabel: string;
    resultHeading: string;
    monthlyDoseLabel: string;
    packsLabel: string;
    ratioLabel: string;
    ratioValue: string;
    addPackBtn: string;
    neemUpsellBtn: string;
    viewStoreBtn: string;
    packsWord: string;
  }
> = {
  en: {
    proofEyebrow: '60-Second At-Home Purity Check',
    proofTitle: 'Real Cow-Dung Vermicompost vs Fake Dyed Waste',
    proofSub:
      'Test any compost at home in 1 minute. Cheap market packets often dye sawdust or city sludge with black charcoal — silently burning roots.',
    realTitle: 'Mali India Pure Compost',
    fakeTitle: 'Cheap Bazaar Dyed Waste',
    steps: [
      {
        id: 'water',
        label: '1. Water Glass Test',
        real: 'Stir 1 spoon in clear water: granules stay crumbly and settle steadily without turning water jet-black ink.',
        fake: 'Water turns thick pitch-black immediately from charcoal dye while light sawdust & plastic bits float to top.',
      },
      {
        id: 'touch',
        label: '2. Hand & Aroma Test',
        real: 'Smells clean like wet monsoon forest earth. Leaves zero artificial black ink stains on your fingers.',
        fake: 'Sharp ammonia, garbage, or burnt rubber smell. Leaves stubborn greasy black soot on palms.',
      },
      {
        id: 'roots',
        label: '3. Soil & Root Test',
        real: 'Porous castings stay aerated, grow white feeder roots fast, and invite friendly earthworms.',
        fake: 'Forms brick-hard crusts around stems after watering, triggers fungus gnats and sudden leaf drop.',
      },
    ],
    calcEyebrow: 'Smart Pot Dose Calculator',
    calcTitle: 'Exact Compost & Soil Mix for Your Pots',
    calcSub: 'Pick pot diameter and pot count to see exact monthly organic feeding & pack quantity.',
    potSizeLabel: 'Choose Pot Size',
    potCountLabel: 'Number of Pots',
    resultHeading: 'Recommended Monthly Organic Dose',
    monthlyDoseLabel: 'Pure Vermicompost Feed',
    packsLabel: 'Recommended 1 kg Packs',
    ratioLabel: 'Golden Repotting Mix Ratio',
    ratioValue: '50% Garden Soil + 30% Vermicompost + 20% Cocopeat',
    addPackBtn: 'Add Pure Vermicompost (1 kg)',
    neemUpsellBtn: '+ Cold-Pressed Neem Oil',
    viewStoreBtn: 'Open Full Organic Store',
    packsWord: 'packs (1 kg each)',
  },
  hi: {
    proofEyebrow: 'घर पर 60 सेकंड की शुद्धता जांच',
    proofTitle: 'असली केंचुआ खाद बनाम नकली काली कचरा खाद',
    proofSub:
      'घर के कांच के गिलास में ही पहचानें। बाजार की सस्ती खाद में लकड़ी के बुरादे को काले रंग व नाली कीचड़ में मिलाया जाता है।',
    realTitle: 'माली इंडिया असली शुद्ध खाद',
    fakeTitle: 'बाजार की नकली रंगी कचरा खाद',
    steps: [
      {
        id: 'water',
        label: '1. पानी गिलास टेस्ट',
        real: 'साफ पानी में 1 चम्मच मिलाने पर पानी काला स्याही जैसा नहीं होता और दाने स्वाभाविक नीचे बैठते हैं।',
        fake: 'चारकोल व केमिकल रंग से पानी तुरंत काला गाढ़ा हो जाता है तथा प्लास्टिक-बुरादा ऊपर तैरता है।',
      },
      {
        id: 'touch',
        label: '2. खुशबू व हाथ जांच',
        real: 'पहली बारिश की भीगी मिट्टी जैसी सोंधी खुशबू। उंगलियों पर कोई काला रंग नहीं लगता।',
        fake: 'कचरे, अमोनिया या सड़े पदार्थ की तीखी बदबू। हथेली पर काली कालिख जैसा रंग चिपकता है।',
      },
      {
        id: 'roots',
        label: '3. जड़ व मिट्टी सुरक्षा',
        real: 'भुरभुरी बनावट जड़ों को हवा देती है, सफेद नई जड़ें तेजी से निकलती हैं।',
        fake: 'पानी डालने के बाद मिट्टी पत्थर जैसी सख्त होकर जड़ें जला देती है व कीड़े पैदा करती है।',
      },
    ],
    calcEyebrow: 'स्मार्ट गमला खाद कैलकुलेटर',
    calcTitle: 'अपने गमलों के लिए सही खाद व मिट्टी नापें',
    calcSub: 'गमले का साइज और संख्या चुनें — तुरंत मासिक जैविक खाद व 1 किलो पैक संख्या पाएं।',
    potSizeLabel: 'गमले का साइज चुनें',
    potCountLabel: 'कुल गमले',
    resultHeading: 'मासिक जैविक खुराक व पैक सुझाव',
    monthlyDoseLabel: 'शुद्ध वर्मीकम्पोस्ट खुराक',
    packsLabel: 'अनुशंसित 1 किलो पैक',
    ratioLabel: 'रिपॉटिंग गोल्डन मिट्टी फार्मूला',
    ratioValue: '50% बगीचा मिट्टी + 30% शुद्ध वर्मीकम्पोस्ट + 20% कोकोपीट',
    addPackBtn: 'शुद्ध वर्मीकम्पोस्ट जोड़ें (1 किलो)',
    neemUpsellBtn: '+ शुद्ध नीम तेल जोड़ें',
    viewStoreBtn: 'पूरा जैविक स्टोर देखें',
    packsWord: 'पैक (प्रत्येक 1 किलो)',
  },
  hinglish: {
    proofEyebrow: 'Ghar Par 60-Sec Asli vs Nakli Test',
    proofTitle: 'Asli Kechua Khaad vs Bazaar Ka Kaala Kachra',
    proofSub:
      'Sirf ek saaf paani ke gilaas se check karein. Saste bazaar packs lakdi ke burade aur shehar kachre par kaala rang chadha kar beche jaate hain.',
    realTitle: 'Mali India Asli Shuddh Khaad',
    fakeTitle: 'Nakli Bazaar Kaala Kachra Pack',
    steps: [
      {
        id: 'water',
        label: '1. Paani Gilaas Test',
        real: '1 chammach paani me gholein: paani kaali syahi nahi banta, chhane hue gobar ke granules niche baithte hain.',
        fake: 'Charcoal dye se paani turant jet-black ho jaata hai aur halka burade/plastic upar tairne lagta hai.',
      },
      {
        id: 'touch',
        label: '2. Khushboo & Hath Check',
        real: 'Barish ki geeli mitti jaisi shuddh khushboo. Ungliyon par bilkul kaala rang nahi lagta.',
        fake: 'Sade kachre ya ammonia ki teekhi badboo. Hatheli par kaali kaalikh chipak jaati hai.',
      },
      {
        id: 'roots',
        label: '3. Gamle & Jadein Check',
        real: 'Soft bhurbhuri mitti me safed roots tezi se badhti hain aur fungus nahi lagta.',
        fake: 'Sookhne ke baad pathar jaisi sakht mitti banti hai jo gamle ki jadein jala deti hai.',
      },
    ],
    calcEyebrow: 'Smart Gamla Dose Calculator',
    calcTitle: 'Apne Gamlon Ke Liye Exact Khaad & Mitti Naapein',
    calcSub: 'Gamle ka size aur ginti chunein — turant sahi monthly dose aur 1 kg pack count dekhein.',
    potSizeLabel: 'Gamle Ka Size Chunein',
    potCountLabel: 'Kitne Gamle Hain?',
    resultHeading: 'Monthly Organic Khaad Requirement',
    monthlyDoseLabel: 'Pure Vermicompost Dose',
    packsLabel: 'Suggested 1 kg Pouches',
    ratioLabel: 'Golden Potting Mix Formula',
    ratioValue: '50% Garden Mitti + 30% Asli Vermicompost + 20% Cocopeat',
    addPackBtn: 'Pure Vermicompost Bag Me Daalein (1 kg)',
    neemUpsellBtn: '+ Cold-Pressed Neem Oil',
    viewStoreBtn: 'Pura Organic Store Dekhein',
    packsWord: 'packs (1 kg each)',
  },
};

export const KhaadProofAndCalculator: React.FC<KhaadProofAndCalculatorProps> = ({
  onAddToCart,
  onNavigate,
  showStoreButton = true,
}) => {
  const { lang } = useLanguage();
  const c = COPY[lang];

  const [stepId, setStepId] = useState<ProofStepId>('water');
  const [potSize, setPotSize] = useState<PotSizeId>('10');
  const [potCount, setPotCount] = useState<number>(6);

  const activeStep = c.steps.find((s) => s.id === stepId) ?? c.steps[0];
  const preset = POT_PRESETS.find((p) => p.id === potSize) ?? POT_PRESETS[1];

  const totalGrams = preset.gramsPerPotMonthly * potCount;
  const displayWeight =
    totalGrams >= 1000
      ? `${(totalGrams / 1000).toFixed(totalGrams % 1000 === 0 ? 0 : 1)} kg`
      : `${totalGrams} g`;
  const recommendedPacks = Math.max(1, Math.ceil(totalGrams / 1000));

  const vermicompostPack = PRODUCTS.find((p) => p.id === 'vermicompost-neem-blend');
  const neemOilPack = PRODUCTS.find((p) => p.id === 'cold-pressed-neem-oil');

  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* LEFT: Asli vs Nakli Khaad 60-Second Water Glass Proof */}
          <div className="lg:col-span-6 obsidian-panel rounded-3xl p-5 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#DF9D26]/35 bg-[#0C472D]/70 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#F3C25A]">
                <Droplets className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.7} />
                <span>{c.proofEyebrow}</span>
              </div>

              <h3 className="mt-3 font-serif text-2xl sm:text-[1.85rem] font-medium text-[#F7F5EE]">
                {c.proofTitle}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#B7C9BE]">
                {c.proofSub}
              </p>

              {/* Step Switcher Pills */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {c.steps.map((st) => {
                  const selected = st.id === activeStep.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setStepId(st.id)}
                      className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                        selected
                          ? 'border-[#DF9D26] bg-[#DF9D26] text-[#04140D]'
                          : 'border-[#F7F5EE]/15 bg-[#04140D]/65 text-[#DDE6E0] hover:border-[#DF9D26]/60'
                      }`}
                    >
                      {st.label}
                    </button>
                  );
                })}
              </div>

              {/* Side-by-Side Comparison */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#DF9D26]/35 bg-[#0C472D]/85 p-4 text-[#F7F5EE]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#F3C25A]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={2} />
                    <span>{c.realTitle}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#EDEAE0]">
                    {activeStep.real}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#DF9D26]/30 bg-[#FFFDF8] p-4 text-[#1C2621]">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#A84A2D]">
                    <AlertTriangle className="h-4 w-4 shrink-0" strokeWidth={2} />
                    <span>{c.fakeTitle}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#4A5951]">
                    {activeStep.fake}
                  </p>
                </div>
              </div>
            </div>

            {showStoreButton && onNavigate && (
              <div className="mt-4 pt-3 border-t border-[#F7F5EE]/10 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#DDE6E0]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.7} />
                  <span>0% Municipal Waste • 0% Urea</span>
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('/shop')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#F3C25A] hover:underline"
                >
                  <span>{c.viewStoreBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
              </div>
            )}
          </div>

          {/* RIGHT: Interactive Gamla & Compost Dose Calculator (Strategic Warm Cream Card) */}
          <div className="lg:col-span-6 courtyard-card rounded-3xl p-5 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#A84A2D]/30 bg-[#EDEAE0] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#A84A2D]">
                <Calculator className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.7} />
                <span>{c.calcEyebrow}</span>
              </div>

              <h3 className="mt-3 font-serif text-2xl sm:text-[1.85rem] font-medium text-[#0C472D]">
                {c.calcTitle}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#4A5951]">{c.calcSub}</p>

              {/* Pot Size Picker */}
              <div className="mt-4">
                <p className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-[#4A5951]">
                  {c.potSizeLabel}
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {POT_PRESETS.map((p) => {
                    const selected = p.id === potSize;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPotSize(p.id)}
                        className={`rounded-xl border px-2.5 py-2 text-center text-[11px] font-semibold transition-colors ${
                          selected
                            ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                            : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#1C2621] hover:border-[#0C472D]'
                        }`}
                      >
                        {p.label[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Number of Pots Stepper */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#4A5951]">
                  {c.potCountLabel}:
                </span>
                <div className="flex items-center gap-2">
                  {[2, 6, 12, 20].map((quickNum) => (
                    <button
                      key={quickNum}
                      type="button"
                      onClick={() => setPotCount(quickNum)}
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                        potCount === quickNum
                          ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                          : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#4A5951]'
                      }`}
                    >
                      {quickNum}
                    </button>
                  ))}
                  <div className="flex items-center rounded-full border border-[#0C472D]/35 bg-[#F7F5EE]">
                    <button
                      type="button"
                      aria-label="Decrease pot count"
                      onClick={() => setPotCount((n) => Math.max(1, n - 1))}
                      className="px-2.5 py-1 text-xs font-bold text-[#0C472D]"
                    >
                      −
                    </button>
                    <span className="min-w-[2ch] text-center text-xs font-bold text-[#0C472D]">
                      {potCount}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase pot count"
                      onClick={() => setPotCount((n) => Math.min(40, n + 1))}
                      className="px-2.5 py-1 text-xs font-bold text-[#0C472D]"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Calculation Result Card */}
              <div className="mt-4 rounded-2xl border border-[#DF9D26]/45 bg-[#F7F5EE] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#A84A2D]">
                  {c.resultHeading}
                </p>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-[11px] text-[#4A5951]">{c.monthlyDoseLabel}</p>
                    <p className="font-serif text-2xl font-bold text-[#0C472D]">{displayWeight}</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#4A5951]">{c.packsLabel}</p>
                    <p className="font-serif text-2xl font-bold text-[#0C472D]">
                      {recommendedPacks} <span className="text-xs font-sans font-semibold">{c.packsWord}</span>
                    </p>
                  </div>
                </div>
                <div className="mt-2.5 border-t border-[#DCD6C8] pt-2 text-[11px] text-[#1C2621]">
                  <strong className="text-[#0C472D]">{c.ratioLabel}:</strong> {c.ratioValue}
                </div>
              </div>
            </div>

            {/* 1-Tap Order Buttons */}
            <div className="mt-4 flex flex-wrap gap-2">
              {vermicompostPack && (
                <button
                  type="button"
                  onClick={() => onAddToCart(vermicompostPack)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0C472D] px-4 py-2.5 text-xs font-semibold text-[#F7F5EE] hover:bg-[#083521] whitespace-nowrap"
                >
                  <ShoppingBag className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                  <span>
                    {c.addPackBtn} • {formatINR(vermicompostPack.price)}
                  </span>
                </button>
              )}
              {neemOilPack && (
                <button
                  type="button"
                  onClick={() => onAddToCart(neemOilPack)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0C472D]/35 bg-[#F7F5EE] px-4 py-2.5 text-xs font-semibold text-[#0C472D] hover:border-[#0C472D] whitespace-nowrap"
                >
                  <span>
                    {c.neemUpsellBtn} ({formatINR(neemOilPack.price)})
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
