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
import { CLINIC_DIAGNOSES } from '../data/clinic';
import { PRODUCTS } from '../data/products';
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

const INDIAN_SEASONS = [
  {
    season: 'Garmi (Summer: Mar–Jun)',
    icon: <Sun className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.6} />,
    tips: [
      'Shift Tulsi, Money Plant & ferns under 50% green shade net or morning-only sun',
      'Mulch pot tops with dry leaves or coco peat to prevent afternoon root baking',
      'Water early 6–8 AM or after 6 PM; avoid wetting hot mid-day leaves',
    ],
  },
  {
    season: 'Baarish (Monsoon: Jul–Sep)',
    icon: <CloudRain className="h-4 w-4 text-[#0C472D]" strokeWidth={1.6} />,
    tips: [
      'Unblock pot drainage holes and remove saucers under outdoor planters',
      'Add a spoon of pure Neem Khali to soil every 20 days to prevent root fungus',
      'Ideal window for softwood pruning of Mogra, Gudhal, and Curry Leaf bushes',
    ],
  },
  {
    season: 'Sardi (Winter: Nov–Feb)',
    icon: <Snowflake className="h-4 w-4 text-[#4A5951]" strokeWidth={1.6} />,
    tips: [
      'Cut indoor watering by 40%—touch top 2 inches of soil before watering',
      'Cover outdoor Tulsi lightly with cotton cloth during chilly night frost',
      'Feed Gulab, Guldaudi & Petunia with Rose & Gudhal Potash Booster',
    ],
  },
];

export const ClinicPage: React.FC<ClinicPageProps> = ({
  onAddToCart,
  onQuickViewProduct,
  onBookWithSymptom,
}) => {
  const [selectedKey, setSelectedKey] = useState<SymptomKey>('yellowing');

  const diagnosis =
    CLINIC_DIAGNOSES.find((d) => d.key === selectedKey) ?? CLINIC_DIAGNOSES[0];

  const recommendedProduct =
    PRODUCTS.find((p) => p.id === diagnosis.recommendedProductId) ?? PRODUCTS[0];

  return (
    <div className="py-6 sm:py-12">
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="courtyard-card rounded-3xl p-5 sm:p-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#A84A2D]">
              <Stethoscope className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.6} />
              <span>Mali India Interactive Plant Clinic</span>
            </div>
            <h1 className="mt-2.5 font-serif text-3xl font-medium tracking-tight text-[#0C472D] sm:text-4xl">
              What Is Your Plant Telling You?
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#4A5951]">
              Tap the symptom matching your plant below for an evidence-based organic root-cause
              diagnosis, chemical-free home action, and direct ₹99 video checkup booking.
            </p>
          </div>
        </div>

        {/* 4 Clickable Symptom Chips */}
        <div
          className="mt-5 grid grid-cols-2 gap-2.5 lg:grid-cols-4"
          role="tablist"
          aria-label="Plant symptoms"
        >
          {CLINIC_DIAGNOSES.map((item) => {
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
                    ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                    : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#1C2621] hover:border-[#0C472D]'
                }`}
              >
                <span
                  className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                    isActive
                      ? 'border-[#DF9D26]/60 bg-[#F7F5EE]/10 text-[#DF9D26]'
                      : 'border-[#DCD6C8] bg-[#EDEAE0] text-[#0C472D]'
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
                      isActive ? 'text-[#EDEAE0]/85' : 'text-[#4A5951]'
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
              key={diagnosis.key}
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
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[#0C472D]">
                        <Leaf className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.5} />
                        Organic Clinic Assessment
                      </span>
                      <span className="text-xs font-medium text-[#A84A2D]">
                        {diagnosis.label}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-serif text-xl font-semibold text-[#0C472D] sm:text-2xl">
                        Likely Root Cause
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#1C2621]">
                        {diagnosis.rootCause}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#DCD6C8] bg-[#F7F5EE] p-4 sm:p-5">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0C472D]">
                        <Check className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.75} />
                        <span>Immediate Chemical-Free Home Action</span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#4A5951]">
                        {diagnosis.homeAction}
                      </p>
                    </div>

                    <div className="flex items-start gap-2 text-xs text-[#4A5951]">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#A84A2D]" strokeWidth={1.5} />
                      <p className="leading-relaxed">{diagnosis.warningNote}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-[#DCD6C8] pt-4">
                    <button
                      type="button"
                      onClick={() => onBookWithSymptom(diagnosis.bookingPreFill)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0C472D] px-5 py-3 text-xs sm:text-sm font-medium text-[#F7F5EE] hover:bg-[#083521]"
                    >
                      <Stethoscope className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
                      <span>Book ₹99 Live Video Diagnosis</span>
                    </button>
                    <span className="text-xs text-[#4A5951]">
                      Pre-fills “{diagnosis.label}” on your booking form
                    </span>
                  </div>
                </div>

                {/* Recommended Input */}
                <div className="lg:col-span-5">
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DCD6C8] bg-[#F7F5EE] p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#4A5951]">
                          Clinic Recommended Input
                        </span>
                        <span className="rounded-full bg-[#DF9D26]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#1C2621]">
                          100% Organic
                        </span>
                      </div>

                      <div className="mt-4 flex items-center gap-4">
                        <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#DCD6C8] bg-[#EDEAE0]/55">
                          <ProductPhoto
                            productId={recommendedProduct.id}
                            alt={recommendedProduct.name}
                            fallbackIllustration={recommendedProduct.illustration}
                          />
                        </div>
                        <div>
                          <h3 className="font-serif text-lg font-semibold leading-snug text-[#0C472D]">
                            {recommendedProduct.name}
                          </h3>
                          <p className="mt-1 text-xs text-[#4A5951]">{recommendedProduct.unit}</p>
                          <p className="mt-1 font-serif text-xl font-semibold text-[#1C2621]">
                            {formatINR(recommendedProduct.price)}
                          </p>
                        </div>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-[#4A5951]">
                        {recommendedProduct.tagline}.
                      </p>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[#DCD6C8] pt-4">
                      <button
                        type="button"
                        onClick={() => onQuickViewProduct(recommendedProduct)}
                        className="rounded-full border border-[#0C472D] px-3 py-2.5 text-xs font-medium text-[#0C472D] hover:bg-[#EDEAE0]"
                      >
                        Dosage &amp; Care
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToCart(recommendedProduct)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0C472D] px-3 py-2.5 text-xs font-medium text-[#F7F5EE] hover:bg-[#083521]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.5} />
                        <span>Add to Bag</span>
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
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A84A2D]">
              Indian Climate Calendar
            </span>
            <h2 className="mt-1 font-serif text-2xl font-medium text-[#0C472D] sm:text-3xl">
              Seasonal Care Across Garmi, Baarish &amp; Sardi
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {INDIAN_SEASONS.map((s) => (
              <div key={s.season} className="courtyard-card rounded-3xl p-5">
                <div className="flex items-center gap-2 font-serif text-xl font-semibold text-[#0C472D]">
                  {s.icon}
                  <span>{s.season}</span>
                </div>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#4A5951]">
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
