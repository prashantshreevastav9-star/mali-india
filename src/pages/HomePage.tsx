import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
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
import { ProductCard } from '../components/ProductCard';
import { CORE_PRODUCTS as PRODUCTS } from '../data/coreProducts';
import {
  PLANT_CATEGORIES,
  PLANT_CATEGORY_COUNTS,
  getFastPlantCategoryLabel,
} from '../data/plantMeta';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/ui';
import type { AppRoute, PlantCategory, Product } from '../types';
import type { PublicSocialStats } from '../utils/api';
import { formatCompactCount, formatViewsCount } from '../utils/format';

const OrganicKhaadExplodedShowcase = lazy(() =>
  import('../components/OrganicKhaadExplodedShowcase').then((m) => ({
    default: m.OrganicKhaadExplodedShowcase,
  }))
);
const KhaadProofAndCalculator = lazy(() =>
  import('../components/KhaadProofAndCalculator').then((m) => ({
    default: m.KhaadProofAndCalculator,
  }))
);
const LivingCulturalHubSection = lazy(() =>
  import('../components/CulturalHeritageSections').then((m) => ({
    default: m.LivingCulturalHubSection,
  }))
);
const AmbassadorSpotlightBand = lazy(() =>
  import('../components/CulturalHeritageSections').then((m) => ({
    default: m.AmbassadorSpotlightBand,
  }))
);
const PlantFinderQuiz = lazy(() =>
  import('../components/PlantFinderQuiz').then((m) => ({
    default: m.PlantFinderQuiz,
  }))
);
const HomeAeoSection = lazy(() =>
  import('../components/HomeAeoSection').then((m) => ({
    default: m.HomeAeoSection,
  }))
);
const CustomerReviewsSection = lazy(() =>
  import('../components/CustomerReviewsSection').then((m) => ({
    default: m.CustomerReviewsSection,
  }))
);

const ViewportLazySection: React.FC<{
  minHeightClass: string;
  anchorIds?: string[];
  children: React.ReactNode;
}> = ({ minHeightClass, anchorIds, children }) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const anchorKey = anchorIds?.join('|') ?? '';
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const hash = window.location.hash.replace('#', '');
    if (hash && anchorIds?.includes(hash)) return true;
    return typeof IntersectionObserver === 'undefined';
  });

  useEffect(() => {
    if (visible) return;
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const anchors = anchorKey ? anchorKey.split('|') : [];
    const checkBounds = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && anchors.includes(hash)) {
        setVisible(true);
        return;
      }
      if (window.innerHeight <= 0) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 320 && rect.bottom >= -320) {
        setVisible(true);
      }
    };
    checkBounds();
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { rootMargin: '320px 0px' }
    );
    obs.observe(el);
    window.addEventListener('scroll', checkBounds, { passive: true });
    window.addEventListener('resize', checkBounds, { passive: true });
    window.addEventListener('hashchange', checkBounds);
    return () => {
      obs.disconnect();
      window.removeEventListener('scroll', checkBounds);
      window.removeEventListener('resize', checkBounds);
      window.removeEventListener('hashchange', checkBounds);
    };
  }, [visible, anchorKey]);

  return (
    <div ref={hostRef}>
      {visible ? (
        <Suspense fallback={<div className={`${minHeightClass} bg-[#04140D]`} aria-hidden="true" />}>
          {children}
        </Suspense>
      ) : (
        <div className={`${minHeightClass} bg-[#04140D]`} aria-hidden="true" />
      )}
    </div>
  );
};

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
  const heroSectionRef = useRef<HTMLElement>(null);
  const specimenParallaxRef = useRef<HTMLDivElement>(null);
  const leafLeftRef = useRef<HTMLImageElement>(null);
  const leafRightRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const section = heroSectionRef.current;
      if (!section) return;
      const h = section.offsetHeight || 600;
      const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / h));
      if (specimenParallaxRef.current) {
        const sc = (1 + progress * 0.1).toFixed(4);
        const y = (progress * -18).toFixed(2);
        specimenParallaxRef.current.style.transform = `translate3d(0, ${y}px, 0) scale(${sc})`;
      }
      if (leafLeftRef.current) {
        leafLeftRef.current.style.transform = `translate3d(0, ${(progress * -24).toFixed(2)}px, 0) rotate(-12deg)`;
      }
      if (leafRightRef.current) {
        leafRightRef.current.style.transform = `translate3d(0, ${(progress * 26).toFixed(2)}px, 0) rotate(12deg)`;
      }
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
    };
    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('/plants', { searchQuery: heroSearch.trim() });
  };

  const featuredProducts = CURATED_IDS.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter((p): p is Product => Boolean(p));

  const luckyBambooProduct = PRODUCTS.find((p) => p.id === 'lucky-bamboo-glass-bowl');

  const categoryCards = PLANT_CATEGORIES.filter((c) => c !== 'All Plants').map((cat) => ({
    category: cat,
    label: getFastPlantCategoryLabel(cat, lang),
    count: PLANT_CATEGORY_COUNTS[cat as Exclude<PlantCategory, 'All Plants'>] ?? 0,
  }));

  return (
    <div>
      {/* Full-Bleed Low-Key Botanical Studio Hero (Edges-free specimen stage + Scroll Camera) */}
      <section
        ref={heroSectionRef}
        className="relative w-full overflow-hidden bg-[#04140D] pt-7 pb-10 text-[#F7F5EE] sm:pt-11 sm:pb-14 lg:pt-14 lg:pb-16"
      >
        {/* Warm Radial Studio Spotlight + Rim Glow behind right Specimen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 73% 48%, rgba(223, 157, 38, 0.22) 0%, rgba(15, 86, 54, 0.45) 36%, rgba(4, 20, 13, 0.98) 74%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#DF9D26]/40 to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Editorial & High-Contrast Instant Search Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DF9D26]/35 bg-[#0C472D]/60 px-3.5 py-1.5 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#DF9D26]" />
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F3C25A]">
                  {t.heroPill}
                </span>
              </div>

              <h1 className="mt-4 font-serif text-[2.35rem] font-medium leading-[1.06] tracking-tight text-[#F7F5EE] sm:text-5xl lg:text-[3.65rem]">
                {t.heroTitleStart}{' '}
                <span className="italic font-normal text-[#F3C25A]">{t.heroTitleHighlight}</span>
              </h1>

              <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-[#DDE6E0]/88 sm:text-base">
                {t.heroSub}
              </p>

              {/* High-Contrast Instant Plant Search Bar */}
              <form
                onSubmit={handleHeroSearchSubmit}
                role="search"
                name="plant-search"
                aria-label="Search live Indian plants"
                className="mt-5 max-w-xl"
              >
                <div className="flex items-center rounded-full border border-[#DF9D26]/45 bg-[#FFFDF8] p-1.5 shadow-[0_14px_34px_-16px_rgba(0,0,0,0.75)] focus-within:border-[#DF9D26] focus-within:ring-2 focus-within:ring-[#DF9D26]/35">
                  <Search className="ml-3 h-4 w-4 shrink-0 text-[#4A5951]" strokeWidth={1.6} aria-hidden="true" />
                  <input
                    id="hero-plant-search"
                    name="q"
                    type="search"
                    aria-label={t.searchPlaceholder}
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="min-w-0 w-full bg-transparent px-3 py-2 text-xs sm:text-sm leading-normal text-[#1C2621] placeholder:text-[#4A5951]/70 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-full bg-[#0C472D] px-4 py-2 text-xs font-semibold text-[#F7F5EE] transition-colors hover:bg-[#083521]"
                  >
                    {t.findPlantsBtn}
                  </button>
                </div>

                {/* Quick Tap Multilingual Search Chips */}
                <div className="mt-3 flex items-center gap-1.5 overflow-x-auto sm:flex-wrap no-scrollbar pb-1">
                  <span className="shrink-0 text-[10.5px] font-medium text-[#B7C9BE]">
                    {t.popularLabel}
                  </span>
                  {TRENDING_SEARCHES[lang].map((term) => (
                    <button
                      key={term.query}
                      type="button"
                      onClick={() => onNavigate('/plants', { searchQuery: term.query })}
                      className="shrink-0 rounded-full border border-[#F7F5EE]/15 bg-[#0C472D]/75 px-2.5 py-1 text-[11px] font-medium text-[#EDEAE0] transition-colors hover:border-[#DF9D26] hover:text-[#F3C25A]"
                    >
                      {term.label}
                    </button>
                  ))}
                </div>
              </form>

              {/* Primary Dual Actions */}
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => onNavigate('/plants')}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#DF9D26] px-6 py-3.5 text-sm font-semibold text-[#04140D] shadow-[0_12px_28px_-12px_rgba(223,157,38,0.6)] transition-colors hover:bg-[#F3C25A]"
                >
                  <Sprout className="h-4 w-4" strokeWidth={1.8} />
                  <span>{t.explorePlantsBtn}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/consult')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F7F5EE]/25 bg-[#0C472D]/45 px-6 py-3.5 text-sm font-medium text-[#F7F5EE] backdrop-blur-sm transition-colors hover:border-[#DF9D26]"
                >
                  <Stethoscope className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.6} />
                  <span>{t.bookVideoBtn}</span>
                </button>
              </div>
            </div>

            {/* Right Full-Bleed Specimen Studio Stage: Crisp Upper Type-in-Scene + DOF Leaves + Scroll Camera */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto flex min-h-[450px] sm:min-h-[530px] lg:min-h-[575px] max-w-[540px] flex-col items-center justify-start">
                {/* Warm Halo Spotlight directly behind Glass Bowl */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[54%] left-1/2 h-[310px] w-[310px] sm:h-[400px] sm:w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(223,157,38,0.28) 0%, rgba(28,118,75,0.28) 44%, transparent 72%)',
                  }}
                />

                {/* Type in the Scene: Bright crisp display name placed cleanly in upper zone so Bamboo tips only kiss the bottom edge */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-1 sm:top-2 z-10 flex flex-col items-center text-center leading-[0.86] select-none"
                >
                  <span
                    className="font-serif text-[3.5rem] sm:text-[4.8rem] lg:text-[5.2rem] font-semibold uppercase tracking-tight text-[#F7F5EE]/95"
                    style={{ textShadow: '0 8px 28px rgba(4, 20, 13, 0.92)' }}
                  >
                    {lang === 'hi' ? 'लकी' : 'LUCKY'}
                  </span>
                  <span
                    className="font-serif text-[3.3rem] sm:text-[4.5rem] lg:text-[4.9rem] font-semibold uppercase tracking-tight text-[#F3C25A]/92"
                    style={{ textShadow: '0 8px 28px rgba(4, 20, 13, 0.92)' }}
                  >
                    {lang === 'hi' ? 'बैंबू' : 'BAMBOO'}
                  </span>
                </div>

                {/* Blurred Foreground Leaf Bokeh (Shallow Depth-of-Field at outer corners) */}
                <img
                  ref={leafLeftRef}
                  src="/images/neem-leaf-1.webp"
                  alt=""
                  aria-hidden="true"
                  width={365}
                  height={334}
                  decoding="async"
                  className="pointer-events-none absolute top-24 -left-3 sm:left-0 z-30 w-20 sm:w-24 opacity-65 blur-[2.5px] -rotate-12 will-change-transform"
                />
                <img
                  ref={leafRightRef}
                  src="/images/neem-leaf-2.webp"
                  alt=""
                  aria-hidden="true"
                  width={398}
                  height={364}
                  decoding="async"
                  className="pointer-events-none absolute bottom-28 -right-3 sm:right-0 z-30 w-24 sm:w-28 opacity-60 blur-[3px] rotate-12 will-change-transform"
                />

                {/* Hero Cutout with Scroll-Linked Camera Dolly — framed below top line so LUCKY BAMBOO reads crisply */}
                <div
                  ref={specimenParallaxRef}
                  className="relative z-20 flex items-center justify-center pt-24 sm:pt-32 lg:pt-36 pb-4 will-change-transform"
                >
                  <img
                    src="/images/lucky-bamboo-cutout.webp"
                    alt="3-Tier Healthy Lucky Bamboo Plant in Glass Bowl — Mali India Indore"
                    width={556}
                    height={957}
                    fetchPriority="high"
                    decoding="sync"
                    className="h-[295px] sm:h-[360px] lg:h-[400px] w-auto object-contain drop-shadow-[0_26px_44px_rgba(0,0,0,0.85)]"
                  />
                </div>

                {/* Frameless Floating Frosted Studio HUD cleanly below Glass Bowl on all viewports */}
                <div className="relative z-30 mt-3 sm:mt-4 w-full rounded-2xl border border-[#DF9D26]/30 bg-[#04140D]/82 p-3.5 sm:p-4 backdrop-blur-md shadow-[0_14px_32px_-12px_rgba(0,0,0,0.75)]">
                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-wider text-[#DF9D26] uppercase">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#DF9D26]" />
                        {t.heroShowcase.specimenBadge}
                      </span>
                      <p className="mt-0.5 font-serif text-base sm:text-lg font-semibold leading-snug text-[#F7F5EE] truncate">
                        {t.heroShowcase.captionTitle}
                      </p>
                      <p className="text-[11px] text-[#B7C9BE]">{t.heroShowcase.captionSub}</p>
                    </div>

                    {luckyBambooProduct && (
                      <button
                        type="button"
                        onClick={() => onQuickView(luckyBambooProduct)}
                        className="shrink-0 rounded-full bg-[#DF9D26] px-3.5 py-2 text-[11px] font-bold text-[#04140D] hover:bg-[#F3C25A] whitespace-nowrap"
                      >
                        {t.heroShowcase.inspectBtn}
                      </button>
                    )}
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-[#F7F5EE]/10 pt-2">
                    {t.heroShowcase.pills.map((pill) => (
                      <span
                        key={pill}
                        className="inline-flex items-center gap-1 rounded-full border border-[#F7F5EE]/15 bg-[#0C472D]/40 px-2.5 py-0.5 text-[10px] font-medium text-[#DDE6E0]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#DF9D26]" />
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Obsidian Emerald Trust Strip seamlessly grounding the Dark Studio Hero */}
      <section className="border-y border-[#DF9D26]/20 bg-[#072216]/85 py-5 sm:py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-y-4 gap-x-6 sm:grid-cols-4">
            {t.trustMetrics.map((stat, idx) => {
              const isInstaStat = idx === 3;
              const displayVal = isInstaStat
                ? formatCompactCount(socialStats.followersCount)
                : stat.value;
              return (
                <div
                  key={stat.label}
                  className={`flex items-center gap-2.5 ${
                    idx > 0 ? 'sm:border-l sm:border-[#DF9D26]/20 sm:pl-6' : ''
                  }`}
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#DF9D26]" />
                  <div>
                    <p className="font-serif text-xl sm:text-2xl font-semibold leading-none text-[#F7F5EE]">
                      {displayVal}
                    </p>
                    <p className="mt-1 text-[10.5px] sm:text-xs font-medium uppercase tracking-wider text-[#B7C9BE]">
                      {stat.label}
                    </p>
                    {isInstaStat && socialStats.views90d > 0 && (
                      <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#DF9D26]/20 px-2 py-0.5 text-[10px] font-semibold text-[#F3C25A]">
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
      <Suspense fallback={<div className="min-h-[160px] bg-[#04140D]" aria-hidden="true" />}>
        <AmbassadorSpotlightBand socialStats={socialStats} onBookCheckup={onBookCheckup} />
      </Suspense>

      {/* Pure Real Compost & ₹99 All-India Consultation Promise */}
      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Real Organic Compost Guarantee */}
            <div className="obsidian-panel rounded-3xl p-6 sm:p-8 text-[#F7F5EE]">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DF9D26]/35 bg-[#0C472D]/70 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F3C25A]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                <span>{t.khaadBadge}</span>
              </div>
              <h2 id="organic-khaad-promise" className="mt-3 font-serif text-2xl sm:text-3xl font-medium text-[#F7F5EE]">{t.khaadTitle}</h2>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#DDE6E0]">
                {t.khaadDesc}
              </p>
              <ul className="mt-4 space-y-2 text-xs text-[#DDE6E0]">
                {t.khaadPoints.map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#DF9D26]" strokeWidth={2.2} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('/shop')}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#DF9D26] px-5 py-2.5 text-xs font-bold text-[#04140D] hover:bg-[#F3C25A]"
              >
                <span>{t.khaadBtn}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>

            {/* ₹99 All-India Online Plant Consultation */}
            <div className="courtyard-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#A84A2D]/30 bg-[#F7F5EE] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#A84A2D]">
                  <Stethoscope className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.6} />
                  <span>{t.consultBadge}</span>
                </div>
                <h2 id="video-plant-consultation" className="mt-3 font-serif text-2xl sm:text-3xl font-medium text-[#0C472D]">
                  {t.consultTitle}
                </h2>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#4A5951]">
                  {t.consultDesc}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  {t.consultGrid.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[#DCD6C8] bg-[#F7F5EE] p-3"
                    >
                      <p className="font-semibold text-[#0C472D]">{item.title}</p>
                      <p className="mt-0.5 text-[11px] text-[#4A5951]">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => onNavigate('/consult')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0C472D] px-5 py-2.5 text-xs font-semibold text-[#F7F5EE] hover:bg-[#083521]"
                >
                  <span>{t.consultBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Below-the-fold heavy sections loaded on scroll approach so Hero & Services paint immediately */}
      <ViewportLazySection minHeightClass="min-h-[420px]" anchorIds={['exploded-vermicompost-heading']}>
        <OrganicKhaadExplodedShowcase onAddToCart={onAddToCart} onQuickView={onQuickView} />
      </ViewportLazySection>

      <ViewportLazySection minHeightClass="min-h-[320px]">
        <KhaadProofAndCalculator onAddToCart={onAddToCart} onNavigate={onNavigate} />
      </ViewportLazySection>

      <ViewportLazySection minHeightClass="min-h-[320px]">
        <LivingCulturalHubSection
          onQuickView={onQuickView}
          onAddToCart={onAddToCart}
          onBookCheckup={onBookCheckup}
          onNavigate={onNavigate}
        />
      </ViewportLazySection>

      <ViewportLazySection minHeightClass="min-h-[260px]">
        <PlantFinderQuiz
          onQuickView={onQuickView}
          onAddToCart={onAddToCart}
          onNavigate={onNavigate}
        />
      </ViewportLazySection>

      {/* Browse 7 Indian Plant Collections */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F3C25A]">
                {t.collectionEyebrow}
              </span>
              <h2 id="plant-collections" className="mt-1 font-serif text-2xl font-medium text-[#F7F5EE] sm:text-3xl">
                {t.collectionTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/plants')}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3C25A] hover:underline"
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
                className="obsidian-panel flex flex-col justify-between rounded-2xl p-3.5 text-left transition-all hover:border-[#DF9D26]/65"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DF9D26]/30 bg-[#0C472D] text-[#5DD39E]">
                  {category.includes('Sacred') ? (
                    <Sparkles className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
                  ) : category.includes('Flowers') || category.includes('Blooms') ? (
                    <Flower2 className="h-4 w-4 text-[#F3C25A]" strokeWidth={1.5} />
                  ) : category.includes('Fruits') ? (
                    <Sun className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
                  ) : (
                    <Leaf className="h-4 w-4" strokeWidth={1.5} />
                  )}
                </span>
                <div className="mt-3">
                  <p className="font-serif text-base font-semibold leading-snug text-[#F7F5EE]">
                    {label}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[#B7C9BE]">
                    {count} {t.varietiesSuffix}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Curated Indian Bestsellers Preview */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F3C25A]">
                {t.favoritesEyebrow}
              </span>
              <h2 id="popular-bestsellers" className="mt-1 font-serif text-2xl font-medium text-[#F7F5EE] sm:text-4xl">
                {t.favoritesTitle}
              </h2>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onNavigate('/plants')}
                className="rounded-full bg-[#DF9D26] px-4 py-2 text-xs font-bold text-[#04140D] hover:bg-[#F3C25A]"
              >
                {t.allPlantsBtn}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/shop')}
                className="rounded-full border border-[#DF9D26]/45 bg-[#072216] px-4 py-2 text-xs font-semibold text-[#F7F5EE] hover:border-[#DF9D26] hover:bg-[#0C472D]"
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
            <div className="obsidian-panel flex flex-col justify-between rounded-3xl p-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DF9D26]/30 bg-[#0C472D]/70 px-3 py-1 text-[10.5px] font-semibold text-[#F3C25A]">
                  <Stethoscope className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                  {t.hubClinicBadge}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#F7F5EE]">
                  {t.hubClinicTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#B7C9BE]">{t.hubClinicDesc}</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/clinic')}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3C25A] hover:text-[#DF9D26] hover:underline"
              >
                <span>{t.hubClinicBtn}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>

            <div className="obsidian-panel flex flex-col justify-between rounded-3xl p-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DF9D26]/30 bg-[#0C472D]/70 px-3 py-1 text-[10.5px] font-semibold text-[#F3C25A]">
                  <MapPin className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                  {t.hubIndoreBadge}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#F7F5EE]">
                  {t.hubIndoreTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#B7C9BE]">{t.hubIndoreDesc}</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/indore-care')}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3C25A] hover:text-[#DF9D26] hover:underline"
              >
                <span>{t.hubIndoreBtn}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>

            <div className="obsidian-panel flex flex-col justify-between rounded-3xl p-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DF9D26]/30 bg-[#0C472D]/70 px-3 py-1 text-[10.5px] font-semibold text-[#F3C25A]">
                  <BookOpen className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                  {t.hubGuidesBadge}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#F7F5EE]">
                  {t.hubGuidesTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#B7C9BE]">{t.hubGuidesDesc}</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/guides')}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3C25A] hover:text-[#DF9D26] hover:underline"
              >
                <span>{t.hubGuidesBtn}</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <ViewportLazySection minHeightClass="min-h-[280px]">
        <HomeAeoSection />
      </ViewportLazySection>

      <ViewportLazySection minHeightClass="min-h-[480px]" anchorIds={['customer-reviews']}>
        <CustomerReviewsSection onNavigate={onNavigate} />
      </ViewportLazySection>
    </div>
  );
};
