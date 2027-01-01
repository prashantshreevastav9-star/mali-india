import React, { useState } from 'react';
import {
  ArrowRight,
  Compass,
  Flower2,
  Gift,
  HeartHandshake,
  Leaf,
  ShoppingBag,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { PRODUCTS } from '../data/products';
import { localizeProduct } from '../i18n/catalogHi';
import { getCulturalData, type VastuSpot } from '../i18n/culturalData';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import type { AppRoute, PlantCategory, Product } from '../types';
import { formatCompactCount, formatINR, formatViewsCount } from '../utils/format';
import type { PublicSocialStats } from '../utils/api';
import { InstagramIcon } from './InstagramIcon';
import { ProductPhoto } from './ProductPhoto';

interface CulturalSectionsProps {
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onBookCheckup: (prefillIssue?: string) => void;
  onNavigate: (
    route: AppRoute,
    options?: { searchQuery?: string; plantCategory?: PlantCategory }
  ) => void;
}

type CulturalTab = 'vastu' | 'aushadhi' | 'shagun' | 'nature';

const HUB_LABELS: Record<
  Language,
  {
    eyebrow: string;
    heading: string;
    sub: string;
    tabs: { id: CulturalTab; label: string }[];
  }
> = {
  en: {
    eyebrow: 'Indian Heritage & Modern Balcony Living',
    heading: 'Sacred Vastu, Home Remedies, Shagun & Pollinators',
    sub: 'Switch tabs to explore traditional courtyard wisdom adapted for Indian apartments and homes.',
    tabs: [
      { id: 'vastu', label: 'Vastu Compass' },
      { id: 'aushadhi', label: 'Balcony Pharmacy' },
      { id: 'shagun', label: 'Budget & Living Shagun' },
      { id: 'nature', label: 'Butterflies & Earth' },
    ],
  },
  hi: {
    eyebrow: 'भारतीय संस्कृति व आधुनिक बालकनी जीवन',
    heading: 'शुभ वास्तु, दादी-नानी के पौधे, शगुन और प्रकृति',
    sub: 'अपनी भारतीय बालकनी और आंगन के लिए 4 विशेष अनुभाग टैब बदलकर देखें।',
    tabs: [
      { id: 'vastu', label: 'वास्तु दिशा गाइड' },
      { id: 'aushadhi', label: 'बालकनी औषधालय' },
      { id: 'shagun', label: 'बजट व जीवित शगुन' },
      { id: 'nature', label: 'तितलियां व शुद्ध धरती' },
    ],
  },
  hinglish: {
    eyebrow: 'Indian Sanskar & Modern Balcony Living',
    heading: 'Vastu Compass, Nani-Dadi Remedies, Shagun & Nature',
    sub: 'Apne ghar aur flat ke hisab se neeche 4 tabs me sab kuch ek jagah dekhein.',
    tabs: [
      { id: 'vastu', label: 'Vastu Compass' },
      { id: 'aushadhi', label: 'Balcony Aushadhalaya' },
      { id: 'shagun', label: 'Budget & Green Shagun' },
      { id: 'nature', label: 'Titliyaan & Earth' },
    ],
  },
};

export const AmbassadorSpotlightBand: React.FC<{
  socialStats?: PublicSocialStats;
  onBookCheckup: (issue?: string) => void;
}> = ({ socialStats, onBookCheckup }) => {
  const { lang } = useLanguage();
  const { ui } = getCulturalData(lang);
  const liveFollowers = formatCompactCount(socialStats?.followersCount ?? 72700);
  const liveFollowersBadge = ui.ambassadorFollowersBadge.replace('74K+', liveFollowers);
  const liveViews90d = socialStats?.views90d ?? 0;
  const liveViewsLabel = formatViewsCount(liveViews90d, lang);
  const ambassadorHeading =
    liveViews90d > 0
      ? lang === 'hi'
        ? `पिछले 90 दिनों में ${liveViewsLabel} व्यूज़ के पीछे आपका अपना माली इंडिया परिवार`
        : lang === 'hinglish'
          ? `${liveViewsLabel} 90-Day Views Ke Peeche Aapke Apne Mali India Guides`
          : `The Trusted Faces Behind ${liveViewsLabel} 90-Day Views`
      : ui.ambassadorTitle;

  return (
    <section className="py-7 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="obsidian-panel overflow-hidden rounded-3xl">
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            {/* Left Courtyard Photo of Both Brand Ambassadors */}
            <div className="relative min-h-[320px] h-72 sm:h-96 lg:col-span-5 lg:h-full bg-[#04140D]">
              <img
                src="/ambassadors/duo-courtyard.webp"
                alt="Mali India Brand Ambassadors in Sunny Indian Courtyard"
                width={937}
                height={1678}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1C2621]/75 via-[#1C2621]/25 to-transparent"
              />
              <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DF9D26]/45 bg-[#0C472D]/95 px-3 py-1 text-[11px] font-semibold text-[#F7F5EE] backdrop-blur-xs">
                  <span className="h-2 w-2 rounded-full bg-[#DF9D26]" />
                  {liveFollowersBadge}
                </span>
                {liveViews90d > 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DF9D26]/65 bg-[#1C2621]/90 px-3 py-1 text-[11px] font-semibold text-[#DF9D26] backdrop-blur-xs">
                    <span>
                      {liveViewsLabel}{' '}
                      {lang === 'hi' ? 'व्यूज़ (90 दिन)' : 'Views (Last 90 Days)'}
                    </span>
                  </span>
                )}
              </div>
            </div>

            {/* Right Dual-Voice Conversation & Live Advice */}
            <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DF9D26]/35 bg-[#0C472D]/70 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F3C25A]">
                <InstagramIcon className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                <span>{ui.ambassadorEyebrow}</span>
              </div>

              <h2 id="mali-india-guides" className="mt-3 font-serif text-2xl sm:text-3xl font-medium text-[#F7F5EE]">
                {ambassadorHeading}
              </h2>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#DDE6E0]/88">
                {ui.ambassadorDesc}
              </p>

              {/* Left / Right Split Voice Cards for Both Familiar Characters */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#DF9D26]/45 bg-[#FFFDF8] p-4 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/ambassadors/duo-courtyard.webp"
                      alt={ui.didiRole}
                      width={937}
                      height={1678}
                      loading="lazy"
                      decoding="async"
                      className="h-10 w-10 shrink-0 rounded-full border-2 border-[#DF9D26] object-cover object-[28%_10%]"
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A84A2D]">
                      {ui.didiRole}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#1C2621] italic">
                    {ui.didiLine}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#DF9D26]/35 bg-[#0C472D] p-4 text-[#F7F5EE] shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/ambassadors/duo-courtyard.webp"
                      alt={ui.bhaiyaRole}
                      width={937}
                      height={1678}
                      loading="lazy"
                      decoding="async"
                      className="h-10 w-10 shrink-0 rounded-full border-2 border-[#DF9D26] object-cover object-[72%_5%]"
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#DF9D26]">
                      {ui.bhaiyaRole}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#EDEAE0]">
                    {ui.bhaiyaLine}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onBookCheckup('Balcony / garden consultation with Mali India team')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#DF9D26] px-5 py-2.5 text-xs font-bold text-[#04140D] transition-colors hover:bg-[#F3C25A]"
                >
                  <Stethoscope className="h-3.5 w-3.5 text-[#04140D]" strokeWidth={1.7} />
                  <span>{ui.ambassadorCtaConsult}</span>
                </button>

                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DF9D26]/35 bg-[#04140D]/70 px-4 py-2.5 text-xs font-semibold text-[#F7F5EE] transition-colors hover:border-[#DF9D26]"
                >
                  <InstagramIcon className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                  <span>{ui.ambassadorCtaInsta}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const LivingCulturalHubSection: React.FC<CulturalSectionsProps> = ({
  onQuickView,
  onAddToCart,
  onNavigate,
}) => {
  const { lang } = useLanguage();
  const data = getCulturalData(lang);
  const { ui, vastuSpots, aushadhiItems, saverIds, shagunIds, pollinatorIds } = data;
  const hubCopy = HUB_LABELS[lang];

  const [activeTab, setActiveTab] = useState<CulturalTab>('vastu');
  const [activeSpotId, setActiveSpotId] = useState<VastuSpot['id']>('puja');

  const activeSpot = vastuSpots.find((s) => s.id === activeSpotId) ?? vastuSpots[0];
  const spotProducts = activeSpot.plantIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const saverProducts = saverIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const shagunProducts = shagunIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const pollinatorProducts = pollinatorIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <section className="border-y border-[#DF9D26]/20 bg-[#061A11] py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Unified Royal Tab Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F3C25A]">
              {hubCopy.eyebrow}
            </span>
            <h2 id="indian-garden-hub" className="mt-1 font-serif text-2xl font-medium text-[#F7F5EE] sm:text-3xl">
              {hubCopy.heading}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#B7C9BE]">{hubCopy.sub}</p>
          </div>

          <div
            role="tablist"
            aria-label={hubCopy.heading}
            className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1"
          >
            {hubCopy.tabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                    selected
                      ? 'border-[#DF9D26] bg-[#DF9D26] text-[#04140D] shadow-xs'
                      : 'border-[#F7F5EE]/15 bg-[#072216] text-[#DDE6E0] hover:border-[#DF9D26]/60'
                  }`}
                >
                  {tab.id === 'vastu' && (
                    <Compass
                      className={`h-3.5 w-3.5 ${selected ? 'text-[#04140D]' : 'text-[#DF9D26]'}`}
                      strokeWidth={1.7}
                    />
                  )}
                  {tab.id === 'aushadhi' && (
                    <Leaf
                      className={`h-3.5 w-3.5 ${selected ? 'text-[#04140D]' : 'text-[#DF9D26]'}`}
                      strokeWidth={1.7}
                    />
                  )}
                  {tab.id === 'shagun' && (
                    <Gift
                      className={`h-3.5 w-3.5 ${selected ? 'text-[#04140D]' : 'text-[#F3C25A]'}`}
                      strokeWidth={1.7}
                    />
                  )}
                  {tab.id === 'nature' && (
                    <Flower2
                      className={`h-3.5 w-3.5 ${selected ? 'text-[#04140D]' : 'text-[#F3C25A]'}`}
                      strokeWidth={1.7}
                    />
                  )}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Interactive Vastu & Sacred Placement Explorer */}
        {activeTab === 'vastu' && (
          <div className="mt-5 obsidian-panel rounded-3xl p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#DF9D26]/35 bg-[#0C472D]/70 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#F3C25A]">
                  <Compass className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                  <span>{ui.vastuEyebrow}</span>
                </div>
                <h3 className="mt-2 font-serif text-xl sm:text-2xl font-medium text-[#F7F5EE]">
                  {ui.vastuTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#B7C9BE]">{ui.vastuDesc}</p>
              </div>
              <div className="flex items-center gap-2.5 self-start rounded-full border border-[#DF9D26]/30 bg-[#04140D]/70 px-3 py-1.5 sm:self-center">
                <img
                  src="/ambassadors/duo-courtyard.webp"
                  alt={ui.bhaiyaRole}
                  width={937}
                  height={1678}
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-8 shrink-0 rounded-full border-2 border-[#DF9D26] object-cover object-[72%_5%]"
                />
                <span className="text-[11px] font-semibold text-[#F3C25A]">{ui.bhaiyaRole}</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {vastuSpots.map((spot) => {
                const active = spot.id === activeSpot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveSpotId(spot.id)}
                    className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#DF9D26] bg-[#DF9D26] text-[#04140D] font-bold'
                        : 'border-[#F7F5EE]/15 bg-[#04140D]/60 text-[#DDE6E0] hover:border-[#DF9D26]/60'
                    }`}
                  >
                    {spot.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12 items-start">
              <div className="lg:col-span-4 rounded-2xl border border-[#DF9D26]/40 bg-[#F7F5EE] p-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A84A2D]">
                  {activeSpot.direction}
                </span>
                <p className="mt-1.5 text-sm font-medium text-[#0C472D]">{activeSpot.meaning}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A5951]">
                  {activeSpot.careNote}
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {spotProducts.map((prod) => {
                  const view = localizeProduct(prod, lang);
                  return (
                    <div
                      key={prod.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#DCD6C8] bg-[#F7F5EE] p-3"
                    >
                      <button
                        type="button"
                        onClick={() => onQuickView(prod)}
                        className="text-left text-[#1C2621]"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#DCD6C8] bg-[#EDEAE0]">
                          <ProductPhoto
                            productId={prod.id}
                            alt={view.displayName}
                            fallbackIllustration={prod.illustration}
                          />
                        </div>
                        <p className="mt-2 font-serif text-sm font-semibold text-[#0C472D] line-clamp-1">
                          {view.displayName}
                        </p>
                        <p className="text-[11px] text-[#4A5951] line-clamp-1">{view.placement}</p>
                      </button>

                      <div className="mt-2.5 flex items-center justify-between border-t border-[#DCD6C8]/80 pt-2">
                        <span className="text-xs font-semibold text-[#0C472D]">
                          {formatINR(prod.price)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onAddToCart(prod)}
                          className="inline-flex items-center gap-1 rounded-full bg-[#0C472D] px-2.5 py-1 text-[10.5px] font-medium text-[#F7F5EE] hover:bg-[#083521]"
                        >
                          <ShoppingBag className="h-3 w-3 text-[#DF9D26]" strokeWidth={1.6} />
                          <span>{formatINR(prod.price)}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Grandmother's Balcony Aushadhalaya */}
        {activeTab === 'aushadhi' && (
          <div className="mt-5 obsidian-panel rounded-3xl p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#DF9D26]/35 bg-[#0C472D]/70 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#F3C25A]">
                  <Leaf className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                  <span>{ui.aushadhiEyebrow}</span>
                </div>
                <h3 className="mt-2 font-serif text-xl sm:text-2xl font-medium text-[#F7F5EE]">
                  {ui.aushadhiTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#B7C9BE]">{ui.aushadhiDesc}</p>
              </div>
              <div className="flex items-center gap-2.5 self-start rounded-full border border-[#DF9D26]/35 bg-[#04140D]/70 px-3 py-1.5 sm:self-center">
                <img
                  src="/ambassadors/duo-courtyard.webp"
                  alt={ui.didiRole}
                  width={937}
                  height={1678}
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-8 shrink-0 rounded-full border-2 border-[#DF9D26] object-cover object-[28%_10%]"
                />
                <span className="text-[11px] font-semibold text-[#F3C25A]">{ui.didiRole}</span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
              {aushadhiItems.map((entry) => {
                const prod = PRODUCTS.find((p) => p.id === entry.productId);
                if (!prod) return null;
                const view = localizeProduct(prod, lang);
                return (
                  <div
                    key={entry.productId}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#DF9D26]/25 bg-[#FFFDF8] p-3 text-[#1C2621] transition-colors hover:border-[#DF9D26]"
                  >
                    <button
                      type="button"
                      onClick={() => onQuickView(prod)}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left text-[#1C2621]"
                    >
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#DCD6C8] bg-[#EDEAE0]">
                        <ProductPhoto
                          productId={prod.id}
                          alt={view.displayName}
                          fallbackIllustration={prod.illustration}
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="font-serif text-sm font-semibold text-[#0C472D] truncate">
                            {entry.title}
                          </p>
                          <span className="rounded-full bg-[#EDEAE0] px-2 py-0.5 text-[9.5px] font-semibold text-[#A84A2D]">
                            {entry.useBadge}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11px] text-[#4A5951] line-clamp-2">
                          {entry.traditionUse}
                        </p>
                      </div>
                    </button>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className="text-xs font-semibold text-[#0C472D]">
                        {formatINR(prod.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddToCart(prod)}
                        aria-label={view.displayName}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0C472D] text-[#F7F5EE] hover:bg-[#083521]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-4 border-t border-[#F7F5EE]/10 pt-3 text-[11px] font-medium text-[#B7C9BE]">
              {ui.aushadhiVoice}
            </p>
          </div>
        )}

        {/* Tab 3: Smart Budget Savers + Living Green Shagun Gifts */}
        {activeTab === 'shagun' && (
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 rounded-3xl border border-[#DCD6C8] bg-[#FFFDF8] p-5 sm:p-6 flex flex-col justify-between shadow-xs">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#0C472D]/25 bg-[#EDEAE0] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-[#0C472D]">
                  <HeartHandshake className="h-3.5 w-3.5 text-[#A84A2D]" strokeWidth={1.6} />
                  <span>{ui.saverBadge}</span>
                </div>
                <h3 className="mt-3 font-serif text-xl sm:text-2xl font-medium text-[#0C472D]">
                  {ui.saverTitle}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A5951]">{ui.saverDesc}</p>

                <div className="mt-4 rounded-2xl border border-[#DF9D26]/45 bg-[#F7F5EE] p-3.5">
                  <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#A84A2D]">
                    {ui.saverFormulaTitle}
                  </p>
                  <p className="mt-1 font-serif text-sm font-semibold text-[#0C472D]">
                    {ui.saverFormula}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <p className="mb-2 text-[10.5px] font-semibold uppercase tracking-wider text-[#4A5951]">
                  {ui.saverItemsLabel}
                </p>
                <div className="space-y-2">
                  {saverProducts.map((p) => {
                    const view = localizeProduct(p, lang);
                    return (
                      <div
                        key={p.id}
                        className="flex items-center justify-between gap-2 rounded-2xl border border-[#DCD6C8] bg-[#F7F5EE] p-2"
                      >
                        <button
                          type="button"
                          onClick={() => onQuickView(p)}
                          className="flex min-w-0 flex-1 items-center gap-2.5 text-left text-[#1C2621]"
                        >
                          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-[#DCD6C8]">
                            <ProductPhoto
                              productId={p.id}
                              alt={view.displayName}
                              fallbackIllustration={p.illustration}
                            />
                          </div>
                          <span className="truncate font-serif text-sm font-semibold text-[#0C472D]">
                            {view.displayName}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddToCart(p)}
                          className="shrink-0 rounded-full bg-[#0C472D] px-3 py-1 text-[11px] font-semibold text-[#F7F5EE] hover:bg-[#083521]"
                        >
                          {formatINR(p.price)}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 hidden lg:flex flex-col items-center justify-end overflow-hidden obsidian-panel rounded-3xl pt-4 px-2">
              <img
                src="/ambassadors/duo-cutout.webp"
                alt="Mali India Brand Ambassadors Studio Cutout"
                width={937}
                height={1678}
                loading="lazy"
                decoding="async"
                className="h-full max-h-[370px] w-auto object-contain object-bottom drop-shadow-sm"
              />
            </div>

            <div className="lg:col-span-5 rounded-3xl border border-[#0C472D]/20 bg-[#0C472D] p-5 sm:p-6 text-[#F7F5EE] flex flex-col justify-between shadow-xs">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F7F5EE]/25 bg-[#F7F5EE]/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-[#DF9D26]">
                  <Gift className="h-3.5 w-3.5" strokeWidth={1.6} />
                  <span>{ui.shagunBadge}</span>
                </div>
                <h3 className="mt-3 font-serif text-xl sm:text-2xl font-medium text-[#F7F5EE]">
                  {ui.shagunTitle}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#EDEAE0]/85">{ui.shagunDesc}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {ui.shagunOccasions.map((occ) => (
                    <span
                      key={occ}
                      className="rounded-full border border-[#F7F5EE]/25 bg-[#F7F5EE]/10 px-2.5 py-1 text-[10.5px] text-[#EDEAE0]"
                    >
                      {occ}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {shagunProducts.map((p) => {
                  const view = localizeProduct(p, lang);
                  return (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-2 rounded-2xl border border-[#F7F5EE]/20 bg-[#F7F5EE]/10 p-2"
                    >
                      <button
                        type="button"
                        onClick={() => onQuickView(p)}
                        className="flex min-w-0 flex-1 items-center gap-2.5 text-left text-[#F7F5EE]"
                      >
                        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-[#F7F5EE]/25">
                          <ProductPhoto
                            productId={p.id}
                            alt={view.displayName}
                            fallbackIllustration={p.illustration}
                          />
                        </div>
                        <span className="truncate font-serif text-sm font-semibold text-[#F7F5EE]">
                          {view.displayName}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToCart(p)}
                        className="shrink-0 rounded-full bg-[#DF9D26] px-3 py-1 text-[11px] font-semibold text-[#1C2621] hover:bg-[#e5aa3e]"
                      >
                        {formatINR(p.price)}
                      </button>
                    </div>
                  );
                })}

                <button
                  type="button"
                  onClick={() => onNavigate('/plants', { plantCategory: 'Sacred & Vastu' })}
                  className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#F7F5EE]/35 px-4 py-2 text-xs font-semibold text-[#F7F5EE] hover:bg-[#F7F5EE] hover:text-[#0C472D]"
                >
                  <span>{ui.shagunBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Butterflies, Honeybees & Cow-Dung Stewardship */}
        {activeTab === 'nature' && (
          <div className="mt-5 obsidian-panel rounded-3xl p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#DF9D26]/35 bg-[#0C472D]/70 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#F3C25A]">
                  <Flower2 className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                  <span>{ui.pollinatorEyebrow}</span>
                </div>
                <h3 className="mt-2 font-serif text-xl sm:text-2xl font-medium text-[#F7F5EE]">
                  {ui.pollinatorTitle}
                </h3>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#B7C9BE]">
                  {ui.pollinatorDesc}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {ui.pollinatorTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-full border border-[#DF9D26]/30 bg-[#04140D]/70 px-2.5 py-1 text-[10.5px] font-medium text-[#DDE6E0]"
                    >
                      <Sparkles className="h-2.5 w-2.5 text-[#DF9D26]" strokeWidth={1.6} />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:w-[460px] shrink-0">
                {pollinatorProducts.map((p) => {
                  const view = localizeProduct(p, lang);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onQuickView(p)}
                      className="group rounded-2xl border border-[#DCD6C8] bg-[#F7F5EE] p-2 text-left text-[#1C2621] hover:border-[#0C472D]"
                    >
                      <div className="aspect-square w-full overflow-hidden rounded-xl border border-[#DCD6C8]/80">
                        <ProductPhoto
                          productId={p.id}
                          alt={view.displayName}
                          fallbackIllustration={p.illustration}
                          className="transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-1.5 truncate font-serif text-xs font-semibold text-[#0C472D]">
                        {view.displayName}
                      </p>
                      <p className="text-[10.5px] font-semibold text-[#A84A2D]">
                        {formatINR(p.price)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
