import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Bug,
  Check,
  CloudRain,
  Flower2,
  Leaf,
  ShoppingBag,
  Snowflake,
  Stethoscope,
  Sun,
} from 'lucide-react';
import { ProductPhoto } from '../components/ProductPhoto';
import { PRODUCTS } from '../data/products';
import { localizeProduct } from '../i18n/catalogHi';
import { getClinicDiagnoses } from '../i18n/contentHi';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/ui';
import type { Product, SymptomKey } from '../types';
import { formatINR } from '../utils/format';

interface ClinicPageProps {
  onAddToCart: (product: Product) => void;
  onQuickViewProduct: (product: Product) => void;
  onBookWithSymptom: (symptomSummary: string) => void;
}

const SYMPTOM_ICONS: Record<SymptomKey, React.ReactNode> = {
  yellowing: <Sun className="h-4 w-4" strokeWidth={1.5} />,
  'no-flowers': <Flower2 className="h-4 w-4" strokeWidth={1.5} />,
  'pests-fungus': <Bug className="h-4 w-4" strokeWidth={1.5} />,
  'winter-indoor': <Snowflake className="h-4 w-4" strokeWidth={1.5} />,
};

const SEASON_ICONS = [
  <Sun key="garmi" className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.6} />,
  <CloudRain key="baarish" className="h-4 w-4 text-[#013230]" strokeWidth={1.6} />,
  <Snowflake key="sardi" className="h-4 w-4 text-[#405651]" strokeWidth={1.6} />,
];

export const ClinicPage: React.FC<ClinicPageProps> = ({
  onAddToCart,
  onQuickViewProduct,
  onBookWithSymptom,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].clinicPage;
  const seasons = UI_TEXT[lang].seasons;
  const diagnoses = getClinicDiagnoses(lang);

  const [selectedKey, setSelectedKey] = useState<SymptomKey>('yellowing');

  const diagnosis = diagnoses.find((d) => d.key === selectedKey) ?? diagnoses[0];
  const recommendedProduct =
    PRODUCTS.find((p) => p.id === diagnosis.recommendedProductId) ?? PRODUCTS[0];
  const recView = localizeProduct(recommendedProduct, lang);

  return (
    <div className="py-6 sm:py-12">
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        {/* Header featuring Conversational Consultation Brand Ambassadors */}
        <div className="courtyard-card rounded-3xl p-5 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D3C5AF] bg-[#F3EBDD] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#D14918]">
                <Stethoscope className="h-3.5 w-3.5 text-[#013230]" strokeWidth={1.6} />
                <span>{t.badge}</span>
              </div>
              <h1 className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-[#013230] sm:text-4xl">
                {t.title}
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#405651]">
                {t.subtitle}
              </p>
            </div>

            <div className="lg:col-span-4 flex items-center gap-3.5 rounded-2xl border border-[#D3C5AF] bg-[#FFFDF8] p-3">
              <img
                src="/ambassadors/duo-consult.jpg"
                alt="Mali India Plant Clinic Advisory Team"
                className="h-20 w-24 shrink-0 rounded-xl object-cover object-top"
              />
              <div className="text-xs">
                <p className="font-semibold text-[#013230]">@mali_india777</p>
                <p className="mt-0.5 text-[11px] text-[#405651] leading-snug">
                  {t.bookCta}
                </p>
                <button
                  type="button"
                  onClick={() => onBookWithSymptom(diagnosis.bookingPreFill)}
                  className="mt-2 rounded-full bg-[#013230] px-3 py-1 text-[10.5px] font-semibold text-[#F3EBDD] hover:bg-[#002220]"
                >
                  ₹99 Live Help →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Clickable Symptom Chips */}
        <div
          className="mt-5 grid grid-cols-2 gap-2.5 lg:grid-cols-4"
          role="tablist"
          aria-label="Plant symptoms"
        >
          {diagnoses.map((item) => {
            const isActive = item.key === selectedKey;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedKey(item.key)}
                className={`flex items-start gap-2.5 rounded-2xl border p-3.5 sm:p-4 text-left transition-all ${
                  isActive
                    ? 'border-[#013230] bg-[#013230] text-[#F3EBDD]'
                    : 'border-[#D3C5AF] bg-[#F3EBDD] text-[#0D1B18] hover:border-[#013230]'
                }`}
              >
                <span
                  className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                    isActive
                      ? 'border-[#DF9D26]/60 bg-[#F3EBDD]/10 text-[#DF9D26]'
                      : 'border-[#D3C5AF] bg-[#E9DEC9] text-[#013230]'
                  }`}
                >
                  {SYMPTOM_ICONS[item.key]}
                </span>
                <div>
                  <span className="block text-xs sm:text-sm font-semibold leading-snug">
                    {item.label}
                  </span>
                  <span
                    className={`mt-0.5 hidden sm:block text-xs ${
                      isActive ? 'text-[#E9DEC9]/85' : 'text-[#405651]'
                    }`}
                  >
                    {item.sublabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Diagnosis Card */}
        <div className="mt-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${lang}-${diagnosis.key}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="courtyard-card rounded-3xl p-5 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
                <div className="lg:col-span-7 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D3C5AF] bg-[#F3EBDD] px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[#013230]">
                        <Leaf className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.5} />
                        {t.assessmentTag}
                      </span>
                      <span className="text-xs font-medium text-[#D14918]">
                        {diagnosis.label}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-serif text-xl font-semibold text-[#013230] sm:text-2xl">
                        {t.rootCauseHeading}
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#0D1B18]">
                        {diagnosis.rootCause}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#D3C5AF] bg-[#F3EBDD] p-4 sm:p-5">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#013230]">
                        <Check className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.75} />
                        <span>{t.homeActionHeading}</span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#405651]">
                        {diagnosis.homeAction}
                      </p>
                    </div>

                    <div className="flex items-start gap-2 text-xs text-[#405651]">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D14918]" strokeWidth={1.5} />
                      <p className="leading-relaxed">{diagnosis.warningNote}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-[#D3C5AF] pt-4">
                    <button
                      type="button"
                      onClick={() => onBookWithSymptom(diagnosis.bookingPreFill)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#013230] px-5 py-3 text-xs sm:text-sm font-medium text-[#F3EBDD] hover:bg-[#002220]"
                    >
                      <Stethoscope className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
                      <span>{t.bookCta}</span>
                    </button>
                    <span className="text-xs text-[#405651]">
                      {t.prefillPrefix} “{diagnosis.label}” {t.prefillSuffix}
                    </span>
                  </div>
                </div>

                {/* Recommended Input */}
                <div className="lg:col-span-5">
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-[#D3C5AF] bg-[#F3EBDD] p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#405651]">
                          {t.recommendedHeading}
                        </span>
                        <span className="rounded-full bg-[#DF9D26]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#0D1B18]">
                          {t.organicBadge}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center gap-4">
                        <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#D3C5AF] bg-[#E9DEC9]/55">
                          <ProductPhoto
                            productId={recommendedProduct.id}
                            alt={recView.displayName}
                            fallbackIllustration={recommendedProduct.illustration}
                          />
                        </div>
                        <div>
                          <h3 className="font-serif text-lg font-semibold leading-snug text-[#013230]">
                            {recView.displayName}
                          </h3>
                          <p className="mt-1 text-xs text-[#405651]">{recView.unit}</p>
                          <p className="mt-1 font-serif text-xl font-semibold text-[#0D1B18]">
                            {formatINR(recommendedProduct.price)}
                          </p>
                        </div>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-[#405651]">
                        {recView.tagline}.
                      </p>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[#D3C5AF] pt-4">
                      <button
                        type="button"
                        onClick={() => onQuickViewProduct(recommendedProduct)}
                        className="rounded-full border border-[#013230] px-3 py-2.5 text-xs font-medium text-[#013230] hover:bg-[#E9DEC9]"
                      >
                        {t.dosageCareBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToCart(recommendedProduct)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#013230] px-3 py-2.5 text-xs font-medium text-[#F3EBDD] hover:bg-[#002220]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.5} />
                        <span>{t.addToBagBtn}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Indian Seasonal Care Calendar */}
        <section className="mt-12">
          <div className="mb-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D14918]">
              {t.calendarEyebrow}
            </span>
            <h2 className="mt-1 font-serif text-2xl font-medium text-[#013230] sm:text-3xl">
              {t.calendarTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {seasons.map((s, idx) => (
              <div key={s.season} className="courtyard-card rounded-3xl p-5">
                <div className="flex items-center gap-2 font-serif text-xl font-semibold text-[#013230]">
                  {SEASON_ICONS[idx]}
                  <span>{s.season}</span>
                </div>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#405651]">
                  {s.tips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DF9D26]" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
