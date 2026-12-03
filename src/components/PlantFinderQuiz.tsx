import React, { useMemo, useState } from 'react';
import { ArrowRight, Compass, RotateCcw, ShoppingBag, Sparkles, Sun } from 'lucide-react';
import { INDIAN_PLANTS } from '../data/indianPlants';
import { localizeProduct } from '../i18n/catalogHi';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import type { AppRoute, PlantCategory, Product } from '../types';
import { formatINR } from '../utils/format';
import { ProductPhoto } from './ProductPhoto';

interface PlantFinderQuizProps {
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onNavigate?: (
    route: AppRoute,
    options?: { searchQuery?: string; plantCategory?: PlantCategory }
  ) => void;
}

type LightChoice = 'shade' | 'morning' | 'full';
type GoalChoice = 'vastu' | 'flowers' | 'indoor' | 'edible';
type NeedChoice = 'lowcare' | 'petsafe' | 'budget';

const QUIZ_COPY: Record<
  Language,
  {
    badge: string;
    title: string;
    sub: string;
    lightLabel: string;
    goalLabel: string;
    needLabel: string;
    lights: { id: LightChoice; label: string }[];
    goals: { id: GoalChoice; label: string }[];
    needs: { id: NeedChoice; label: string }[];
    matchedTitle: string;
    browseMoreBtn: string;
    resetBtn: string;
    addBtn: string;
  }
> = {
  en: {
    badge: '3-Tap Balcony & Room Matcher',
    title: 'Find Your 4 Best-Fit Plants in 10 Seconds',
    sub: 'Match India-ready plants from our 140+ collection by your exact sunlight, corner purpose, and budget.',
    lightLabel: '1. Light in Your Space',
    goalLabel: '2. What You Want',
    needLabel: '3. Special Preference',
    lights: [
      { id: 'shade', label: 'Shaded Room / AC' },
      { id: 'morning', label: 'Soft Morning Sun' },
      { id: 'full', label: 'Bright Full Sun' },
    ],
    goals: [
      { id: 'vastu', label: 'Sacred & Vastu' },
      { id: 'flowers', label: 'Daily Flowers' },
      { id: 'indoor', label: 'Air Purifiers & Desk' },
      { id: 'edible', label: 'Kitchen & Fruits' },
    ],
    needs: [
      { id: 'lowcare', label: 'Low Care (Busy Home)' },
      { id: 'petsafe', label: 'Pet & Kids Safe' },
      { id: 'budget', label: 'Under ₹199 Budget' },
    ],
    matchedTitle: 'Top 4 Matched Specimens for Your Home',
    browseMoreBtn: 'Browse All Matching Plants',
    resetBtn: 'Reset',
    addBtn: 'Add',
  },
  hi: {
    badge: '3-टैप पौधा खोजक (Quiz)',
    title: '10 सेकंड में अपने घर के लिए 4 बेस्ट पौधे चुनें',
    sub: 'धूप, बालकनी की जरूरत और बजट के अनुसार हमारे 140+ पौधों में से तुरंत सही मिलान पाएं।',
    lightLabel: '1. आपकी जगह की धूप',
    goalLabel: '2. आपका मुख्य उद्देश्य',
    needLabel: '3. विशेष प्राथमिकता',
    lights: [
      { id: 'shade', label: 'छांव / कमरा / AC' },
      { id: 'morning', label: 'हल्की सुबह की धूप' },
      { id: 'full', label: 'तेज छत की धूप' },
    ],
    goals: [
      { id: 'vastu', label: 'शुभ व वास्तु पौधे' },
      { id: 'flowers', label: 'पूजा व रंगीन फूल' },
      { id: 'indoor', label: 'इनडोर हवा शुद्धि / डेस्क' },
      { id: 'edible', label: 'रसोई हर्ब व फल' },
    ],
    needs: [
      { id: 'lowcare', label: 'कम देखभाल (मजबूत)' },
      { id: 'petsafe', label: 'पालतू-सुरक्षित (Pet Safe)' },
      { id: 'budget', label: '₹199 से कम बजट' },
    ],
    matchedTitle: 'आपके घर के लिए शीर्ष 4 उपयुक्त पौधे',
    browseMoreBtn: '140+ पौधों में और देखें',
    resetBtn: 'रीसेट',
    addBtn: 'जोड़ें',
  },
  hinglish: {
    badge: '3-Tap Perfect Plant Finder',
    title: '10 Second Me Apne Ghar Ke 4 Best Paudhe Dhoondhein',
    sub: 'Apne flat ki dhoop, pasand aur budget ke hisab se 140+ collection me se turant match paayein.',
    lightLabel: '1. Ghar / Balcony Ki Dhoop',
    goalLabel: '2. Kis Type Ka Paudha Chahiye?',
    needLabel: '3. Khas Requirement',
    lights: [
      { id: 'shade', label: 'Chhaon / Kamra / AC' },
      { id: 'morning', label: 'Halki Subah Dhoop' },
      { id: 'full', label: 'Tez Terrace Dhoop' },
    ],
    goals: [
      { id: 'vastu', label: 'Shubh & Vastu' },
      { id: 'flowers', label: 'Puja & Daily Phool' },
      { id: 'indoor', label: 'Indoor Air & Desk' },
      { id: 'edible', label: 'Kitchen Herbs & Fal' },
    ],
    needs: [
      { id: 'lowcare', label: 'Kam Care (Easy)' },
      { id: 'petsafe', label: 'Pet & Kids Safe' },
      { id: 'budget', label: '₹199 Se Kam' },
    ],
    matchedTitle: 'Aapke Ghar Ke Liye Best 4 Matched Paudhe',
    browseMoreBtn: 'Is Category Ke Aur Paudhe Dekhein',
    resetBtn: 'Reset',
    addBtn: 'Add',
  },
};

const GOAL_TO_CATEGORY: Record<GoalChoice, PlantCategory> = {
  vastu: 'Sacred & Vastu',
  flowers: 'Fragrant & Puja Flowers',
  indoor: 'Air-Purifying Indoor',
  edible: 'Fruits & Edibles',
};

export const PlantFinderQuiz: React.FC<PlantFinderQuizProps> = ({
  onQuickView,
  onAddToCart,
  onNavigate,
}) => {
  const { lang } = useLanguage();
  const q = QUIZ_COPY[lang];

  const [light, setLight] = useState<LightChoice>('morning');
  const [goal, setGoal] = useState<GoalChoice>('vastu');
  const [need, setNeed] = useState<NeedChoice>('lowcare');

  const matches = useMemo(() => {
    const scored = INDIAN_PLANTS.map((plant) => {
      let score = 0;

      // Light matching
      const s = plant.sunlight ?? '';
      if (light === 'shade' && (s === 'Low Light' || s === 'Bright Indirect')) score += 4;
      if (light === 'morning' && (s === 'Morning Sun' || s === 'Bright Indirect')) score += 4;
      if (light === 'full' && (s === 'Full Sun' || s === 'Morning Sun')) score += 4;

      // Goal matching
      const cat = plant.plantCategory ?? '';
      const tags = plant.tags ?? [];
      if (goal === 'vastu' && (cat === 'Sacred & Vastu' || tags.includes('Vastu'))) score += 5;
      if (
        goal === 'flowers' &&
        (cat === 'Fragrant & Puja Flowers' ||
          cat === 'Balcony Blooms' ||
          tags.includes('Flowering') ||
          tags.includes('Fragrant'))
      ) {
        score += 5;
      }
      if (
        goal === 'indoor' &&
        (cat === 'Air-Purifying Indoor' || tags.includes('Air Purifier'))
      ) {
        score += 5;
      }
      if (
        goal === 'edible' &&
        (cat === 'Fruits & Edibles' ||
          cat === 'Kitchen & Spices' ||
          cat === 'Medicinal & Ayurvedic' ||
          tags.includes('Edible'))
      ) {
        score += 5;
      }

      // Preference matching
      if (need === 'lowcare' && tags.includes('Low Care')) score += 3;
      if (need === 'petsafe' && tags.includes('Pet Safe')) score += 3;
      if (need === 'budget' && plant.price <= 199) score += 3;

      // Mild bonus so classic iconic Indian picks bubble nicely on ties
      if (
        ['rama-tulsi', 'jade-kuber-plant', 'crassula-ovata-money-tree', 'lucky-bamboo-glass-bowl', 'motia-mogra', 'kashmiri-red-gulab', 'kadi-patta', 'meethi-neem-kadi-patta'].includes(
          plant.id
        )
      ) {
        score += 1;
      }

      return { plant, score };
    });

    return scored
      .sort((a, b) => b.score - a.score || a.plant.price - b.plant.price)
      .slice(0, 4)
      .map((item) => item.plant);
  }, [light, goal, need]);

  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="courtyard-card rounded-3xl p-5 sm:p-8 royal-brass-hairline">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#0C472D]/25 bg-[#F7F5EE] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#0C472D]">
                <Compass className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.7} />
                <span>{q.badge}</span>
              </div>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#0C472D]">
                {q.title}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#4A5951]">{q.sub}</p>
            </div>

            <button
              type="button"
              onClick={() => {
                setLight('morning');
                setGoal('vastu');
                setNeed('lowcare');
              }}
              className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#DCD6C8] bg-[#FFFDF8] px-3 py-1.5 text-[11px] font-semibold text-[#4A5951] hover:border-[#0C472D] hover:text-[#0C472D]"
            >
              <RotateCcw className="h-3 w-3" strokeWidth={1.7} />
              <span>{q.resetBtn}</span>
            </button>
          </div>

          {/* 3-Column Pill Selectors */}
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-3.5">
              <p className="mb-2 flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-[#A84A2D]">
                <Sun className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                <span>{q.lightLabel}</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {q.lights.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLight(opt.id)}
                    className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                      light === opt.id
                        ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                        : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#1C2621] hover:border-[#0C472D]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-3.5">
              <p className="mb-2 flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-[#A84A2D]">
                <Sparkles className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                <span>{q.goalLabel}</span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {q.goals.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setGoal(opt.id)}
                    className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                      goal === opt.id
                        ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                        : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#1C2621] hover:border-[#0C472D]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-3.5">
              <p className="mb-2 text-[10.5px] font-semibold uppercase tracking-wider text-[#A84A2D]">
                {q.needLabel}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {q.needs.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setNeed(opt.id)}
                    className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                      need === opt.id
                        ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                        : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#1C2621] hover:border-[#0C472D]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Live Results */}
          <div className="mt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0C472D]">
                {q.matchedTitle}
              </p>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('/plants', { plantCategory: GOAL_TO_CATEGORY[goal] })
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0C472D] hover:underline"
                >
                  <span>{q.browseMoreBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {matches.map((plant) => {
                const view = localizeProduct(plant, lang);
                return (
                  <div
                    key={plant.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-3 transition-all hover:border-[#0C472D]"
                  >
                    <button
                      type="button"
                      onClick={() => onQuickView(plant)}
                      className="text-left"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#DCD6C8] bg-[#EDEAE0]">
                        <ProductPhoto
                          productId={plant.id}
                          alt={view.displayName}
                          fallbackIllustration={plant.illustration}
                        />
                      </div>
                      <p className="mt-2 font-serif text-sm font-semibold text-[#0C472D] line-clamp-1">
                        {view.displayName}
                      </p>
                      <p className="text-[11px] text-[#4A5951] line-clamp-1">{view.placement}</p>
                    </button>

                    <div className="mt-2.5 flex items-center justify-between border-t border-[#DCD6C8] pt-2">
                      <span className="text-xs font-bold text-[#0C472D]">
                        {formatINR(plant.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddToCart(plant)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#0C472D] px-2.5 py-1 text-[11px] font-semibold text-[#F7F5EE] hover:bg-[#083521]"
                      >
                        <ShoppingBag className="h-3 w-3 text-[#DF9D26]" strokeWidth={1.6} />
                        <span>{q.addBtn}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
