import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Flower2,
  Leaf,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Sprout,
  Stethoscope,
  Sun,
} from 'lucide-react';
import { CustomerReviewsSection } from '../components/CustomerReviewsSection';
import {
  AmbassadorSpotlightBand,
  LivingCulturalHubSection,
} from '../components/CulturalHeritageSections';
import { KhaadProofAndCalculator } from '../components/KhaadProofAndCalculator';
import { PlantFinderQuiz } from '../components/PlantFinderQuiz';
import { ProductCard } from '../components/ProductCard';
import { INDIAN_PLANTS, PLANT_CATEGORIES } from '../data/indianPlants';
import { PRODUCTS } from '../data/products';
import { getPlantCategoryLabel } from '../i18n/catalogHi';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/ui';
import type { AppRoute, PlantCategory, Product } from '../types';
import type { PublicSocialStats } from '../utils/api';
import { formatCompactCount, formatViewsCount } from '../utils/format';

interface HomePageProps {
  socialStats: PublicSocialStats;
  onNavigate: (
    route: AppRoute,
    options?: { searchQuery?: string; plantCategory?: PlantCategory }
  ) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBookCheckup: (prefillIssue?: string) => void;
}

const TRENDING_SEARCHES: Record<Language, { query: string; label: string }[]> = {
  en: [
    { query: 'Brahma Kamal', label: 'Brahma Kamal' },
    { query: 'Laxmi Kamal', label: 'Laxmi Kamal' },
    { query: 'Rubber Plant', label: 'Rubber Plant' },
    { query: 'Spider Plant', label: 'Spider Plant' },
    { query: 'Tulsi', label: 'Holy Basil' },
    { query: 'Mogra', label: 'Jasmine' },
    { query: 'Lucky Bamboo', label: 'Lucky Bamboo' },
    { query: 'Nimbu', label: 'Key Lime' },
  ],
  hi: [
    { query: 'Brahma Kamal', label: 'ब्रह्म कमल' },
    { query: 'Laxmi Kamal', label: 'लक्ष्मी कमल' },
    { query: 'Rubber Plant', label: 'रबर प्लांट' },
    { query: 'Spider Plant', label: 'स्पाइडर प्लांट' },
    { query: 'Tulsi', label: 'तुलसी' },
    { query: 'Mogra', label: 'मोगरा' },
    { query: 'Lucky Bamboo', label: 'लकी बैंबू' },
    { query: 'Nimbu', label: 'नींबू' },
  ],
  hinglish: [
    { query: 'Brahma Kamal', label: 'Brahma Kamal' },
    { query: 'Laxmi Kamal', label: 'Laxmi / Vishnu Kamal' },
    { query: 'Rubber Plant', label: 'Rubber Plant' },
    { query: 'Spider Plant', label: 'Spider Plant' },
    { query: 'Tulsi', label: 'Tulsi Ji' },
    { query: 'Mogra', label: 'Mogra & Chandni' },
    { query: 'Lucky Bamboo', label: 'Lucky Bamboo' },
    { query: 'Nimbu', label: 'Nimbu' },
  ],
};

const CURATED_IDS = [
  'combo-gulab-gudhal-bloom',
  'combo-money-plant-indoor',
  'combo-pest-ant-shield',
  'combo-terrace-potting-pro',
  'vermicompost-neem-blend',
  'neem-khali-1kg',
  'sarso-khali-1kg',
  'bone-meal-wood-ash',
  'epsom-salt-1kg',
  'chiti-powder-1kg',
  'cold-pressed-neem-oil',
  'coco-peat-1kg-brick',
  'brahma-kamal-night-blooming',
  'laxmi-kamal-succulent',
  'rama-tulsi',
  'meethi-neem-kadi-patta',
];

export const HomePage: React.FC<HomePageProps> = ({
  socialStats,
  onNavigate,
  onQuickView,
  onAddToCart,
  onBookCheckup,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].home;
  const [heroSearch, setHeroSearch] = useState('');

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('/plants', { searchQuery: heroSearch.trim() });
  };

  const featuredProducts = CURATED_IDS.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter((p): p is Product => Boolean(p));

  const categoryCards = PLANT_CATEGORIES.filter((c) => c !== 'All Plants').map((cat) => {
    const count = INDIAN_PLANTS.filter((p) => p.plantCategory === cat).length;
    return {
      category: cat,
      label: getPlantCategoryLabel(cat, lang),
      count,
    };
  });

  return (
    <div>
      {/* Deep Botanical Emerald Courtyard Sanctuary Hero (Zero Pouches — Pure Living Nature) */}
      <section className="sanctuary-hero relative overflow-hidden pt-7 pb-16 sm:pt-11 sm:pb-20 lg:pt-14 lg:pb-24 text-[#F3EBDD]">
        {/* Subtle Architectural Botanical Foliage Silhouette */}
        <svg
          aria-hidden="true"
          viewBox="0 0 280 340"
          className="pointer-events-none absolute -top-6 -left-10 h-72 w-72 sm:h-96 sm:w-96 text-[#F3EBDD]/[0.045]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <path d="M28 328C48 220 96 142 198 48" strokeLinecap="round" />
          <path d="M122 140C115 92 144 58 188 52C175 96 154 128 122 140Z" />
          <path d="M88 195C42 178 24 142 30 98C68 118 86 155 88 195Z" />
          <path d="M138 178C178 168 214 184 234 222C190 226 156 208 138 178Z" />
          <path d="M68 258C30 245 14 214 16 178C50 194 68 224 68 258Z" />
        </svg>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial & Sanctuary Search Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F3EBDD]/22 bg-[#F3EBDD]/10 px-3.5 py-1.5 backdrop-blur-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B35]" />
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F3EBDD]">
                  {t.heroPill}
                </span>
              </div>

              <h1 className="mt-4 font-serif text-[2.45rem] font-medium leading-[1.04] tracking-tight text-[#F3EBDD] sm:text-5xl lg:text-[3.8rem]">
                {t.heroTitleStart}{' '}
                <span className="text-sunbeam italic font-normal">{t.heroTitleHighlight}</span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#E9DEC9]/90 sm:text-base">
                {t.heroSub}
              </p>

              {/* Elevated Morning-Cream Plant Search Capsule */}
              <form onSubmit={handleHeroSearchSubmit} className="mt-6 max-w-xl">
                <div className="flex items-center rounded-full border border-[#F3EBDD]/40 bg-[#FFFDF9] p-1.5 shadow-[0_20px_48px_-14px_rgba(0,0,0,0.48)] focus-within:ring-2 focus-within:ring-[#FF7843]/40">
                  <Search className="ml-3 h-4 w-4 shrink-0 text-[#405651]" strokeWidth={1.7} />
                  <input
                    type="text"
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full bg-transparent px-3 py-2 text-xs sm:text-sm text-[#0D1B18] placeholder:text-[#405651]/75 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-full bg-[#E85A24] px-4 py-2 text-xs font-semibold text-[#FFFDF8] transition-colors hover:bg-[#CE4713] shadow-xs"
                  >
                    {t.findPlantsBtn}
                  </button>
                </div>

                {/* Translucent Botanical Quick Search Chips */}
                <div className="mt-3 flex items-center gap-1.5 overflow-x-auto sm:flex-wrap no-scrollbar pb-1">
                  <span className="shrink-0 text-[10.5px] font-medium text-[#E9DEC9]/80">
                    {t.popularLabel}
                  </span>
                  {TRENDING_SEARCHES[lang].map((term) => (
                    <button
                      key={term.query}
                      type="button"
                      onClick={() => onNavigate('/plants', { searchQuery: term.query })}
                      className="shrink-0 rounded-full border border-[#F3EBDD]/20 bg-[#F3EBDD]/10 px-2.5 py-1 text-[11px] font-medium text-[#F3EBDD] transition-colors hover:border-[#FF7B42] hover:bg-[#F3EBDD]/18"
                    >
                      {term.label}
                    </button>
                  ))}
                </div>
              </form>

              {/* High-Contrast Dual Action Buttons */}
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => onNavigate('/plants')}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E85A24] px-6 py-3.5 text-sm font-semibold text-[#FFFDF8] shadow-[0_14px_34px_-8px_rgba(232,90,36,0.58)] transition-all hover:bg-[#CE4713]"
                >
                  <Sprout className="h-4 w-4 text-[#FFE6C7]" strokeWidth={1.7} />
                  <span>{t.explorePlantsBtn}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/consult')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F3EBDD]/35 bg-[#F3EBDD]/10 px-6 py-3.5 text-sm font-medium text-[#F3EBDD] backdrop-blur-xs transition-colors hover:bg-[#F3EBDD]/18"
                >
                  <Stethoscope className="h-4 w-4 text-[#FF844B]" strokeWidth={1.6} />
                  <span>{t.bookVideoBtn}</span>
                </button>
              </div>
            </div>

            {/* Right Column: Sculpted Courtyard Archway — Living Nature Sanctuary (Zero Pouches) */}
            <div className="lg:col-span-6">
              <div className="group relative mx-auto max-w-[465px]">
                {/* Soft sunlit warmth glow behind archway */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-t-[260px] rounded-b-[40px] bg-gradient-to-tr from-[#E85A24]/15 via-[#DF9D26]/10 to-transparent blur-2xl"
                />

                <div className="relative overflow-hidden rounded-t-[240px] rounded-b-[28px] border border-[#F3EBDD]/25 bg-[#002422] shadow-[0_32px_70px_-18px_rgba(0,0,0,0.62)]">
                  {/* Pure Unobstructed Living Sanctuary Photograph (Zero Pouches) */}
                  <div className="relative aspect-[4/4.35] w-full overflow-hidden">
                    <img
                      src="/images/hero-sanctuary.jpg"
                      alt="Mali India Sunlit Indian Courtyard Sanctuary — Tulsi, Hibiscus, Mogra, Aparajita & Money Plant"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#002422]/75 to-transparent"
                    />
                    <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full border border-[#F3EBDD]/25 bg-[#013230]/80 px-3 py-1 text-[10px] font-medium tracking-wider text-[#F3EBDD] backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FF7843]" />
                      Indore • Pan-India 3–5 Days
                    </span>
                  </div>

                  {/* Sculpted Dark-Emerald Conservatory Pedestal Cleanly Below Blooms */}
                  <div className="border-t border-[#F3EBDD]/15 bg-[#002422] p-4 sm:p-5">
                    <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1.5 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#FF8C5A]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B35]" />
                          {t.heroShowcase.specimenBadge}
                        </span>
                        <p className="mt-1 font-serif text-lg font-semibold leading-snug text-[#F3EBDD]">
                          {t.heroShowcase.captionTitle}
                        </p>
                        <p className="text-[11px] text-[#E9DEC9]/85">
                          {t.heroShowcase.captionSub}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onNavigate('/plants')}
                          className="rounded-full bg-[#E85A24] px-3.5 py-2 text-[11px] font-semibold text-[#FFFDF8] transition-colors hover:bg-[#CE4713] whitespace-nowrap"
                        >
                          {t.heroShowcase.inspectBtn}
                        </button>
                        <button
                          type="button"
                          onClick={() => onBookCheckup('Balcony & courtyard flowering care')}
                          className="rounded-full border border-[#F3EBDD]/30 bg-[#F3EBDD]/10 px-3 py-2 text-[11px] font-semibold text-[#F3EBDD] transition-colors hover:bg-[#F3EBDD]/20 whitespace-nowrap"
                        >
                          {t.heroShowcase.bookBtn}
                        </button>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#F3EBDD]/12 pt-2.5">
                      {t.heroShowcase.pills.map((pill) => (
                        <span
                          key={pill}
                          className="inline-flex items-center gap-1 rounded-full border border-[#F3EBDD]/18 bg-[#F3EBDD]/8 px-2.5 py-0.5 text-[10px] font-medium text-[#F3EBDD]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#FF844B]" />
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Floating Cream Sanctuary Trust Dock (Bridges Deep Emerald Hero -> Warm Cream Canvas) */}
      <section className="relative z-10 -mt-9 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-[#D3C5AF] bg-[#FFFDF9] px-5 py-5 shadow-[0_24px_60px_-24px_rgba(1,50,48,0.22)] sm:px-8 sm:py-6">
          <div className="grid grid-cols-2 gap-y-4 gap-x-6 sm:grid-cols-4">
            {t.trustMetrics.map((stat, idx) => {
              const isInstaStat = idx === 3;
              const displayVal = isInstaStat
                ? formatCompactCount(socialStats.followersCount)
                : stat.value;
              return (
                <div
                  key={stat.label}
                  className={`flex items-center gap-3 ${
                    idx > 0 ? 'sm:border-l sm:border-[#D3C5AF] sm:pl-6' : ''
                  }`}
                >
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#E85A24]" />
                  <div>
                    <p className="font-serif text-xl sm:text-2xl font-semibold leading-none text-[#013230]">
                      {displayVal}
                    </p>
                    <p className="mt-1 text-[10.5px] sm:text-xs font-medium uppercase tracking-wider text-[#405651]">
                      {stat.label}
                    </p>
                    {isInstaStat && socialStats.views90d > 0 && (
                      <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#E85A24]/12 px-2 py-0.5 text-[10px] font-semibold text-[#C44214]">
                        {formatViewsCount(socialStats.views90d, lang)}{' '}
                        {lang === 'hi' ? 'व्यूज़ (90 दिन)' : 'views (90 days)'}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brand Ambassadors Spotlight (@mali_india777) */}
      <AmbassadorSpotlightBand socialStats={socialStats} onBookCheckup={onBookCheckup} />

      {/* Pure Real Compost & ₹99 All-India Consultation Promise */}
      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Real Organic Compost Guarantee */}
            <div className="relative overflow-hidden rounded-3xl border border-[#F3EBDD]/15 bg-[#013230] p-6 sm:p-8 text-[#F3EBDD] shadow-[0_22px_50px_-24px_rgba(1,50,48,0.55)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-[#E85A24]/18 blur-3xl"
              />
              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#F3EBDD]/20 bg-[#F3EBDD]/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#FF8C5A]">
                  <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>{t.khaadBadge}</span>
                </div>
                <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-medium">{t.khaadTitle}</h2>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#E9DEC9]/90">
                  {t.khaadDesc}
                </p>
                <ul className="mt-4 space-y-2 text-xs text-[#E9DEC9]">
                  {t.khaadPoints.map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#FF7843]" strokeWidth={2.2} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => onNavigate('/shop')}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#E85A24] px-5 py-2.5 text-xs font-semibold text-[#FFFDF8] shadow-[0_10px_24px_-8px_rgba(232,90,36,0.55)] transition-colors hover:bg-[#CE4713]"
                >
                  <span>{t.khaadBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
              </div>
            </div>

            {/* ₹99 All-India Online Plant Consultation */}
            <div className="courtyard-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D14918]/30 bg-[#F3EBDD] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#D14918]">
                  <Stethoscope className="h-3.5 w-3.5 text-[#013230]" strokeWidth={1.6} />
                  <span>{t.consultBadge}</span>
                </div>
                <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-medium text-[#013230]">
                  {t.consultTitle}
                </h2>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#405651]">
                  {t.consultDesc}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  {t.consultGrid.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[#D3C5AF] bg-[#F3EBDD] p-3"
                    >
                      <p className="font-semibold text-[#013230]">{item.title}</p>
                      <p className="mt-0.5 text-[11px] text-[#405651]">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => onNavigate('/consult')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#013230] px-5 py-2.5 text-xs font-semibold text-[#F3EBDD] hover:bg-[#002220]"
                >
                  <span>{t.consultBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 60-Second Asli vs Nakli Khaad Test + Smart Gamla Dose Calculator */}
      <KhaadProofAndCalculator onAddToCart={onAddToCart} onNavigate={onNavigate} />

      {/* 4-Tab Living Indian Garden Heritage Hub (Vastu, Balcony Pharmacy, Budget & Shagun, Nature) */}
      <LivingCulturalHubSection
        onQuickView={onQuickView}
        onAddToCart={onAddToCart}
        onBookCheckup={onBookCheckup}
        onNavigate={onNavigate}
      />

      {/* 3-Tap Interactive Balcony & Room Plant Matcher */}
      <PlantFinderQuiz
        onQuickView={onQuickView}
        onAddToCart={onAddToCart}
        onNavigate={onNavigate}
      />

      {/* Browse 7 Indian Plant Collections */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D14918]">
                {t.collectionEyebrow}
              </span>
              <h2 className="mt-1 font-serif text-2xl font-medium text-[#013230] sm:text-3xl">
                {t.collectionTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/plants')}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#013230] hover:underline"
            >
              <span>{t.viewAllPlants}</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
            {categoryCards.map(({ category, label, count }) => (
              <button
                key={category}
                type="button"
                onClick={() => onNavigate('/plants', { plantCategory: category })}
                className="courtyard-card courtyard-card-interactive group flex flex-col justify-between rounded-2xl p-3.5 text-left"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#013230]/10 text-[#013230] transition-colors group-hover:bg-[#013230] group-hover:text-[#F3EBDD]">
                  {category.includes('Sacred') ? (
                    <Sparkles className="h-4 w-4 text-[#E85A24] group-hover:text-[#FF8C5A]" strokeWidth={1.5} />
                  ) : category.includes('Flowers') || category.includes('Blooms') ? (
                    <Flower2 className="h-4 w-4 text-[#D14918] group-hover:text-[#FF8C5A]" strokeWidth={1.5} />
                  ) : category.includes('Fruits') ? (
                    <Sun className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
                  ) : (
                    <Leaf className="h-4 w-4" strokeWidth={1.5} />
                  )}
                </span>
                <div className="mt-3">
                  <p className="font-serif text-base font-semibold leading-snug text-[#013230]">
                    {label}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[#405651]">
                    {count} {t.varietiesSuffix}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Curated Indian Bestsellers Preview on Tonal Sandstone Surface */}
      <section className="border-y border-[#D3C5AF]/70 bg-[#E9DEC9]/45 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D14918]">
                {t.favoritesEyebrow}
              </span>
              <h2 className="mt-1 font-serif text-2xl font-medium text-[#013230] sm:text-4xl">
                {t.favoritesTitle}
              </h2>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onNavigate('/plants')}
                className="rounded-full bg-[#013230] px-4 py-2 text-xs font-semibold text-[#F3EBDD] hover:bg-[#002220]"
              >
                {t.allPlantsBtn}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/shop')}
                className="rounded-full border border-[#013230] px-4 py-2 text-xs font-semibold text-[#013230] hover:bg-[#E9DEC9]"
              >
                {t.shopKhaadBtn}
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 sm:gap-5">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Multi-Page Services Hub */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="courtyard-card flex flex-col justify-between rounded-3xl p-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#013230]/10 px-3 py-1 text-[10.5px] font-semibold text-[#013230]">
                  <Stethoscope className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                  {t.hubClinicBadge}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#013230]">
                  {t.hubClinicTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#405651]">{t.hubClinicDesc}</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/clinic')}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#013230] hover:underline"
              >
                <span>{t.hubClinicBtn}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-[#F3EBDD]/20 bg-[#013230] p-6 text-[#F3EBDD] shadow-[0_22px_50px_-24px_rgba(1,50,48,0.55)] flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#E85A24]/22 blur-2xl"
              />
              <div className="relative">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F3EBDD]/20 bg-[#F3EBDD]/10 px-3 py-1 text-[10.5px] font-semibold text-[#FF8C5A]">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} />
                  {t.hubIndoreBadge}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#F3EBDD]">
                  {t.hubIndoreTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#E9DEC9]/90">{t.hubIndoreDesc}</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/indore-care')}
                className="relative mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#E85A24] px-4 py-2 text-xs font-semibold text-[#FFFDF8] transition-colors hover:bg-[#CE4713]"
              >
                <span>{t.hubIndoreBtn}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>

            <div className="courtyard-card flex flex-col justify-between rounded-3xl p-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DF9D26]/20 px-3 py-1 text-[10.5px] font-semibold text-[#0D1B18]">
                  <BookOpen className="h-3.5 w-3.5 text-[#013230]" strokeWidth={1.6} />
                  {t.hubGuidesBadge}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#013230]">
                  {t.hubGuidesTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#405651]">{t.hubGuidesDesc}</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/guides')}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#013230] hover:underline"
              >
                <span>{t.hubGuidesBtn}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Customer & Google Reviews / Quality Guarantees */}
      <CustomerReviewsSection onNavigate={onNavigate} />
    </div>
  );
};
