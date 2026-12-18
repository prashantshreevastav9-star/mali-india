import React, { useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  Clock,
  Leaf,
  ShoppingBag,
  Stethoscope,
} from 'lucide-react';
import { InstagramIcon } from '../components/InstagramIcon';
import { ProductPhoto } from '../components/ProductPhoto';
import { CARE_GUIDES } from '../data/guides';
import { FAQ_ITEMS } from '../data/community';
import { BUSINESS_INFO } from '../data/legal';
import { PRODUCTS } from '../data/products';
import { localizeProduct } from '../i18n/catalogHi';
import { getCareGuides, getFaqItems } from '../i18n/contentHi';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/ui';
import type { Product } from '../types';
import { formatINR } from '../utils/format';

interface GuidesPageProps {
  onAddToCart: (product: Product) => void;
  onBookCheckup: (issue: string) => void;
}

export const GuidesPage: React.FC<GuidesPageProps> = ({
  onAddToCart,
  onBookCheckup,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].guides;
  const guides = getCareGuides(lang);
  const faqs = getFaqItems(lang);

  const [selectedGuideId, setSelectedGuideId] = useState<string>(CARE_GUIDES[0].id);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const activeGuide = guides.find((g) => g.id === selectedGuideId) ?? guides[0];
  const relatedProduct =
    PRODUCTS.find((p) => p.id === activeGuide.relatedProductId) ?? PRODUCTS[0];
  const relView = localizeProduct(relatedProduct, lang);

  return (
    <div className="py-6 sm:py-12">
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <div className="courtyard-card rounded-3xl p-5 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D3C5AF] bg-[#F3EBDD] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#D14918]">
                <BookOpen className="h-3.5 w-3.5 text-[#013230]" strokeWidth={1.6} />
                <span>{t.badge}</span>
              </div>
              <h1 className="mt-2.5 font-serif text-3xl font-medium text-[#013230] sm:text-4xl">
                {t.title}
              </h1>
            </div>

            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#D3C5AF] bg-[#F3EBDD] px-4 py-2 text-xs font-semibold text-[#013230] hover:border-[#013230]"
            >
              <InstagramIcon className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
              <span>
                {t.watchReels} {BUSINESS_INFO.instagramHandle}
              </span>
            </a>
          </div>
        </div>

        {/* Guide Selector Cards + Inline Reader */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Guide Tabs */}
          <div className="lg:col-span-4 space-y-3">
            {guides.map((guide) => {
              const active = guide.id === activeGuide.id;
              return (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => setSelectedGuideId(guide.id)}
                  className={`flex w-full items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all ${
                    active
                      ? 'border-[#013230] bg-[#013230] text-[#F3EBDD]'
                      : 'border-[#D3C5AF] bg-[#F3EBDD] text-[#0D1B18] hover:border-[#013230]'
                  }`}
                >
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#D3C5AF]/60 bg-[#F3EBDD]">
                    <ProductPhoto
                      productId={guide.relatedProductId}
                      alt={guide.title}
                      fallbackIllustration={guide.illustration}
                    />
                  </div>
                  <div className="min-w-0">
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-wider ${
                        active ? 'text-[#DF9D26]' : 'text-[#D14918]'
                      }`}
                    >
                      {guide.categoryLabel}
                    </span>
                    <p className="mt-0.5 font-serif text-base font-semibold leading-snug">
                      {guide.title}
                    </p>
                    <span
                      className={`mt-1 inline-flex items-center gap-1 text-[10.5px] ${
                        active ? 'text-[#E9DEC9]/80' : 'text-[#405651]'
                      }`}
                    >
                      <Clock className="h-3 w-3" strokeWidth={1.5} />
                      {guide.readTime}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Full Inline Guide Reader */}
          <article className="lg:col-span-8 rounded-3xl border border-[#D3C5AF] bg-[#FFFDF8] p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D3C5AF] pb-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D14918]">
                  {activeGuide.categoryLabel} • {activeGuide.seasonTag}
                </span>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#013230] sm:text-3xl">
                  {activeGuide.title}
                </h2>
              </div>
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#D3C5AF] bg-[#E9DEC9]/50">
                <ProductPhoto
                  productId={activeGuide.relatedProductId}
                  alt={activeGuide.title}
                  fallbackIllustration={activeGuide.illustration}
                  priority
                />
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#0D1B18]">{activeGuide.summary}</p>

            <div className="mt-5 space-y-3.5">
              {activeGuide.steps.map((step) => (
                <div
                  key={step.heading}
                  className="rounded-2xl border border-[#D3C5AF] bg-[#F3EBDD] p-4"
                >
                  <h3 className="font-serif text-lg font-semibold text-[#013230]">
                    {step.heading}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#405651]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#013230]/20 bg-[#E9DEC9]/60 p-4 text-xs">
              <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-[#013230]" strokeWidth={1.5} />
              <div>
                <strong className="uppercase tracking-wider text-[#013230]">{t.fieldTip}</strong>{' '}
                <span className="text-[#405651]">{activeGuide.proTip}</span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-[#D3C5AF] pt-5 sm:flex-row">
              <button
                type="button"
                onClick={() => onAddToCart(relatedProduct)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#013230] px-5 py-3 text-xs font-semibold text-[#F3EBDD] hover:bg-[#002220]"
              >
                <ShoppingBag className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
                <span>
                  {t.addWord} {relView.displayName} ({formatINR(relatedProduct.price)})
                </span>
              </button>

              <button
                type="button"
                onClick={() => onBookCheckup(activeGuide.bookingIssue)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#013230] px-5 py-3 text-xs font-semibold text-[#013230] hover:bg-[#E9DEC9]"
              >
                <Stethoscope className="h-4 w-4" strokeWidth={1.5} />
                <span>{t.bookCheckup}</span>
              </button>
            </div>
          </article>
        </div>

        {/* FAQ Accordion */}
        <section className="mt-12 rounded-3xl border border-[#D3C5AF] bg-[#F3EBDD] p-6 sm:p-10">
          <h2 className="font-serif text-2xl font-medium text-[#013230] sm:text-3xl">
            {t.faqTitle}
          </h2>
          <div className="mt-5 divide-y divide-[#D3C5AF]">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-serif text-lg font-medium text-[#013230] sm:text-xl">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#405651] transition-transform ${
                        isOpen ? 'rotate-180 text-[#013230]' : ''
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#405651]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
