import React, { Suspense, lazy, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Flower2,
  HeartHandshake,
  Home,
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
import { ProductPhoto } from '../components/ProductPhoto';

const BambooHero3D = lazy(() =>
  import('../components/BambooHero3D').then((m) => ({ default: m.BambooHero3D }))
);
import { TESTIMONIALS } from '../data/community';
import { INDIAN_PLANTS, PLANT_CATEGORIES } from '../data/indianPlants';
import { PRODUCTS } from '../data/products';
import type { AppRoute, PlantCategory, Product } from '../types';

interface HomePageProps {
  onNavigate: (route: AppRoute, options?: { searchQuery?: string; plantCategory?: PlantCategory }) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBookCheckup: (prefillIssue?: string) => void;
}

const TRENDING_SEARCHES = [
  'Tulsi',
  'Meethi Neem',
  'Mogra',
  'Aparajita',
  'Lucky Bamboo',
  'Snake Plant',
  'Nimbu',
];

const CURATED_IDS = [
  'rama-tulsi',
  'meethi-neem-kadi-patta',
  'lucky-bamboo-glass-bowl',
  'motia-mogra',
  'blue-aparajita',
  'snake-plant-zeylanica',
  'vermicompost-neem-blend',
  'cold-pressed-neem-oil',
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onQuickView,
  onAddToCart,
  onBookCheckup,
}) => {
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
    return { category: cat, count };
  });

  return (
    <div>
      {/* Heritage Courtyard Hero */}
      <section className="relative pt-5 pb-10 sm:pt-10 lg:pt-12 lg:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial & Mobile-First Search Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#A84A2D]/30 bg-[#EDEAE0]/80 px-3.5 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A84A2D]" />
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#0C472D]">
                  Indore’s Courtyard Nursery • 108+ Indian Plants
                </span>
              </div>

              <h1 className="mt-4 font-serif text-[2.35rem] font-medium leading-[1.06] tracking-tight text-[#0C472D] sm:text-5xl lg:text-[3.65rem]">
                Pure Indian Plants,{' '}
                <span className="italic font-normal text-[#A84A2D]">Organic Care.</span>
              </h1>

              <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-[#4A5951] sm:text-base">
                From auspicious <strong>Rama Tulsi</strong> &amp; <strong>Meethi Neem</strong> to
                108+ balcony &amp; courtyard plants, chemical-free khaad, and ₹99 1-on-1 live video
                diagnosis from Indore.
              </p>

              {/* Mobile-First Instant Plant Search Bar */}
              <form onSubmit={handleHeroSearchSubmit} className="mt-5 max-w-xl">
                <div className="flex items-center rounded-full border border-[#0C472D]/35 bg-[#FFFDF8] p-1.5 shadow-xs focus-within:border-[#0C472D] focus-within:ring-2 focus-within:ring-[#0C472D]/15">
                  <Search className="ml-3 h-4 w-4 shrink-0 text-[#4A5951]" strokeWidth={1.6} />
                  <input
                    type="text"
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    placeholder="Search 108+ plants (Tulsi, Kadi Patta, Mogra...)"
                    className="w-full bg-transparent px-3 py-2 text-xs sm:text-sm text-[#1C2621] placeholder:text-[#4A5951]/70 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-full bg-[#0C472D] px-4 py-2 text-xs font-semibold text-[#F7F5EE] transition-colors hover:bg-[#083521]"
                  >
                    Find Plants
                  </button>
                </div>

                {/* Quick Tap Hindi/English Chips */}
                <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                  <span className="shrink-0 text-[10.5px] font-medium text-[#4A5951]">Popular:</span>
                  {TRENDING_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => onNavigate('/plants', { searchQuery: term })}
                      className="shrink-0 rounded-full border border-[#DCD6C8] bg-[#EDEAE0]/70 px-2.5 py-1 text-[11px] font-medium text-[#1C2621] hover:border-[#0C472D] hover:text-[#0C472D]"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </form>

              {/* Primary Dual Actions */}
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => onNavigate('/plants')}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0C472D] px-6 py-3.5 text-sm font-medium text-[#F7F5EE] transition-colors hover:bg-[#083521]"
                >
                  <Sprout className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
                  <span>Explore 108+ Indian Plants</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/consult')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0C472D] bg-[#F7F5EE] px-6 py-3.5 text-sm font-medium text-[#0C472D] transition-colors hover:bg-[#EDEAE0]"
                >
                  <Stethoscope className="h-4 w-4 text-[#A84A2D]" strokeWidth={1.5} />
                  <span>Book ₹99 Video Checkup</span>
                </button>
              </div>
            </div>

            {/* Right Column: Interactive 3D Specimen (Lazy-Loaded for Fast Mobile 4G) */}
            <div className="lg:col-span-6">
              <Suspense
                fallback={
                  <div className="mx-auto flex h-[430px] max-w-[490px] flex-col items-center justify-center overflow-hidden rounded-t-[240px] rounded-b-3xl border border-[#DCD6C8] bg-[#EDEAE0]/70 p-8">
                    <div className="h-60 w-60 overflow-hidden rounded-t-[140px] rounded-b-2xl border border-[#DCD6C8]">
                      <ProductPhoto
                        productId="lucky-bamboo-glass-bowl"
                        alt="3-Tier Lucky Bamboo Specimen"
                        fallbackIllustration="lucky-bamboo"
                        priority
                      />
                    </div>
                    <span className="mt-4 text-xs font-medium text-[#4A5951]">
                      Loading interactive 3D botanical view…
                    </span>
                  </div>
                }
              >
                <BambooHero3D onBookCheckup={onBookCheckup} />
              </Suspense>
            </div>
          </div>

          {/* Trust Strip */}
          <div className="mt-10 border-y border-[#DCD6C8] py-4 sm:py-5">
            <div className="grid grid-cols-2 gap-y-4 gap-x-6 sm:grid-cols-4">
              {[
                { value: '108+', label: 'Indian Home Plants' },
                { value: '100% Real', label: 'Zero-Kachra Khaad' },
                { value: '₹99 Online', label: 'Pan-India Plant Clinic' },
                { value: '72.7K+', label: 'Plant Lovers Trust Us' },
              ].map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`flex items-center gap-2.5 ${
                    idx > 0 ? 'sm:border-l sm:border-[#DCD6C8] sm:pl-6' : ''
                  }`}
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#DF9D26]" />
                  <div>
                    <p className="font-serif text-xl sm:text-2xl font-semibold leading-none text-[#0C472D]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[10.5px] sm:text-xs font-medium uppercase tracking-wider text-[#4A5951]">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pure Real Khaad & ₹99 All-India Consultation Promise */}
      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Real Organic Khaad Guarantee */}
            <div className="rounded-3xl border border-[#0C472D]/20 bg-[#0C472D] p-6 sm:p-8 text-[#F7F5EE]">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F7F5EE]/25 bg-[#F7F5EE]/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#DF9D26]">
                <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>Real Organic Khaad • Zero Kachra Guarantee</span>
              </div>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-medium">
                Asli Khaad, Koi Kachra Ya Fake Filler Nahi
              </h2>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#EDEAE0]/85">
                Market mein milne wali sasti black-dyed sawdust ya municipal kachra compost aapke
                paudhon ki jadein jala deti hai. Mali India aapko deta hai 100% pure, sieved,
                microbe-rich cow-dung vermicompost, cold-pressed neem khali &amp; real bone meal.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-[#EDEAE0]">
                {[
                  'Zero municipal garbage / city sludge, zero charcoal dye',
                  'Zero chemical urea, DAP, or synthetic growth hormones',
                  'Pan-India 3–5 day dispatch in moisture-sealed kraft pouches',
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#DF9D26]" strokeWidth={2.2} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('/shop')}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#F7F5EE] px-5 py-2.5 text-xs font-semibold text-[#0C472D] hover:bg-[#EDEAE0]"
              >
                <span>Shop Real Organic Khaad &amp; Fertilizers</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>

            {/* ₹99 All-India Online Plant Consultation */}
            <div className="courtyard-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#A84A2D]/30 bg-[#F7F5EE] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#A84A2D]">
                  <Stethoscope className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.6} />
                  <span>All-India Online Consultation • Just ₹99</span>
                </div>
                <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-medium text-[#0C472D]">
                  Kya Kare, Kya Na Kare, Kyu Aur Kaise — Sab Live Samjhein
                </h2>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#4A5951]">
                  India ke kisi bhi shehar se sirf ₹99 mein 15-min 1-on-1 live video call par apne
                  har paudhe ki problem dikhayein aur exact organic solution paayein.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  {[
                    { title: 'Kyu (Root Cause)', desc: 'Paani, mitti, dhoop ya pest ki asli wajah' },
                    { title: 'Kya Kare (Action)', desc: 'Exact organic khaad, neem & pruning steps' },
                    { title: 'Kya Na Kare (Avoid)', desc: 'Wo galtiyan jo paudhe ko sukha deti hain' },
                    { title: 'Kaise (Schedule)', desc: 'Written WhatsApp watering & feeding chart' },
                  ].map((item) => (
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
                  <span>Book ₹99 Online Consultation</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Browse 7 Indian Plant Collections */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A84A2D]">
                Curated For Indian Homes
              </span>
              <h2 className="mt-1 font-serif text-2xl font-medium text-[#0C472D] sm:text-3xl">
                Shop by Indian Courtyard Collection
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/plants')}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C472D] hover:underline"
            >
              <span>View all 108+ plants</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
            {categoryCards.map(({ category, count }) => (
              <button
                key={category}
                type="button"
                onClick={() => onNavigate('/plants', { plantCategory: category })}
                className="courtyard-card flex flex-col justify-between rounded-2xl p-3.5 text-left transition-all hover:border-[#0C472D]"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0C472D]/10 text-[#0C472D]">
                  {category.includes('Sacred') ? (
                    <Sparkles className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
                  ) : category.includes('Flowers') || category.includes('Blooms') ? (
                    <Flower2 className="h-4 w-4 text-[#A84A2D]" strokeWidth={1.5} />
                  ) : category.includes('Fruits') ? (
                    <Sun className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
                  ) : (
                    <Leaf className="h-4 w-4" strokeWidth={1.5} />
                  )}
                </span>
                <div className="mt-3">
                  <p className="font-serif text-base font-semibold leading-snug text-[#0C472D]">
                    {category}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[#4A5951]">
                    {count} varieties →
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
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A84A2D]">
                Most Loved Across India
              </span>
              <h2 className="mt-1 font-serif text-2xl font-medium text-[#0C472D] sm:text-4xl">
                Home Garden Favorites &amp; Organic Khaad
              </h2>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onNavigate('/plants')}
                className="rounded-full bg-[#0C472D] px-4 py-2 text-xs font-semibold text-[#F7F5EE] hover:bg-[#083521]"
              >
                All 108+ Plants
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/shop')}
                className="rounded-full border border-[#0C472D] px-4 py-2 text-xs font-semibold text-[#0C472D] hover:bg-[#EDEAE0]"
              >
                Organic Khaad &amp; Kits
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
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0C472D]/10 px-3 py-1 text-[10.5px] font-semibold text-[#0C472D]">
                  <Stethoscope className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                  Plant Clinic Triage
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0C472D]">
                  What Is Your Plant Telling You?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4A5951]">
                  Diagnose yellowing leaves, bud drop, mealybugs, or winter indoor stress with
                  instant home remedies &amp; ₹99 live specialist calls.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/clinic')}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C472D] hover:underline"
              >
                <span>Open Plant Clinic</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>

            <div className="courtyard-card flex flex-col justify-between rounded-3xl p-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A84A2D]/15 px-3 py-1 text-[10.5px] font-semibold text-[#A84A2D]">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} />
                  Indore Home Mali
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0C472D]">
                  15-Day Recurring Care in Indore
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4A5951]">
                  Hands-on pruning, gudai, organic compost feeding &amp; kitchen setups across Vijay
                  Nagar, Palasia, Saket &amp; Bypass townships.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/indore-care')}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C472D] hover:underline"
              >
                <span>Explore Indore Service</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>

            <div className="courtyard-card flex flex-col justify-between rounded-3xl p-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DF9D26]/20 px-3 py-1 text-[10.5px] font-semibold text-[#1C2621]">
                  <BookOpen className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.6} />
                  Care Journal &amp; Guides
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0C472D]">
                  Seasonal Indian Care Protocols
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4A5951]">
                  Step-by-step organic formulas for Lucky Bamboo, Desi Rose, Tulsi, Kadi Patta, and
                  7-day balcony microgreens.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/guides')}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C472D] hover:underline"
              >
                <span>Read Care Guides</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Community Voices */}
      <section className="border-t border-[#DCD6C8] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <HeartHandshake className="h-5 w-5 text-[#A84A2D]" strokeWidth={1.5} />
              <h2 className="font-serif text-2xl font-medium text-[#0C472D] sm:text-3xl">
                Trusted by Indian Plant Parents
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="text-xs font-semibold text-[#0C472D] hover:underline"
            >
              Our Indore Story →
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.id}
                className="courtyard-card flex flex-col justify-between rounded-2xl p-4"
              >
                <p className="text-xs leading-relaxed text-[#1C2621]">“{t.quote}”</p>
                <footer className="mt-3 border-t border-[#DCD6C8] pt-2.5">
                  <p className="font-serif text-base font-semibold text-[#0C472D]">{t.name}</p>
                  <p className="text-[11px] text-[#4A5951]">
                    {t.location} • {t.serviceUsed}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#4A5951]">
            <Home className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.5} />
            <span>Need help picking the right balcony plants?</span>
            <button
              type="button"
              onClick={() => onNavigate('/consult')}
              className="font-semibold text-[#0C472D] underline"
            >
              Book a ₹99 Live Checkup
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
