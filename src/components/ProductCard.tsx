import React from 'react';
import { Droplets, Eye, Leaf, ShoppingBag, Sun } from 'lucide-react';
import { localizeProduct } from '../i18n/catalogHi';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/ui';
import type { Product } from '../types';
import { formatINR } from '../utils/format';
import { ProductPhoto } from './ProductPhoto';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  onAddToCart,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].productCard;
  const view = localizeProduct(product, lang);

  return (
    <article className="group courtyard-card flex flex-col justify-between rounded-3xl p-2.5 sm:p-3.5 transition-all duration-200 hover:border-[#0C472D]/55">
      <div>
        {/* Jharokha Arch Real Plant Photo Frame */}
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={view.displayName}
          className="relative block aspect-[4/4.3] w-full overflow-hidden rounded-t-[110px] rounded-b-2xl border border-[#DCD6C8]/90 bg-[#EDEAE0]"
        >
          <ProductPhoto
            productId={product.id}
            alt={view.displayName}
            fallbackIllustration={product.illustration}
            className="transition-transform duration-500 group-hover:scale-105"
          />

          {/* Subtle bottom vignette for unobstructed pill legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#1C2621]/45 to-transparent"
          />

          {/* Delivery / Badge Pill aligned on wide flat bottom edge */}
          <span
            className={`absolute bottom-2 left-2 max-w-[calc(100%-16px)] truncate rounded-full border px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold tracking-wide backdrop-blur-xs ${
              product.indoreOnly
                ? 'border-[#F7F5EE]/40 bg-[#A84A2D]/90 text-[#F7F5EE]'
                : 'border-[#DCD6C8]/90 bg-[#F7F5EE]/94 text-[#0C472D]'
            }`}
          >
            {view.badge}
          </span>

          {/* Benefit Micro-Pill */}
          {view.tags && view.tags[0] && (
            <span className="absolute bottom-2 right-2 hidden sm:inline-flex items-center gap-1 rounded-full bg-[#F7F5EE]/94 px-2 py-0.5 text-[9.5px] font-semibold text-[#1C2621] backdrop-blur-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#DF9D26]" />
              {view.tags[0]}
            </span>
          )}
        </button>

        {/* Bilingual Metadata */}
        <div className="mt-3 px-0.5 sm:px-1">
          <div className="flex items-center justify-between gap-1 text-[10px] font-medium uppercase tracking-wider text-[#4A5951]">
            <span className="truncate">{view.categoryLabel}</span>
          </div>

          <h3 className="mt-1 font-serif text-base sm:text-lg font-semibold leading-snug text-[#0C472D]">
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="text-left hover:underline line-clamp-2"
            >
              {view.displayName}
            </button>
          </h3>

          {view.secondaryName && (
            <p className="mt-0.5 text-[11px] font-medium text-[#A84A2D] truncate">
              {view.secondaryName}
            </p>
          )}

          {/* Care Micro-Specs for Live Plants OR Tagline for Store Items */}
          {product.isLivePlant && view.sunlight && view.water ? (
            <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[10px] text-[#4A5951]">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#DCD6C8] bg-[#F7F5EE] px-2 py-0.5">
                <Sun className="h-2.5 w-2.5 text-[#DF9D26]" strokeWidth={1.75} />
                {view.sunlight}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#DCD6C8] bg-[#F7F5EE] px-2 py-0.5">
                <Droplets className="h-2.5 w-2.5 text-[#0C472D]" strokeWidth={1.75} />
                {view.water}
              </span>
            </div>
          ) : (
            <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-[#4A5951]">
              {view.tagline}
            </p>
          )}
        </div>
      </div>

      {/* Price + Mobile-First Actions */}
      <div className="mt-3 border-t border-[#DCD6C8] px-0.5 pt-3 sm:px-1">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <span className="font-serif text-xl sm:text-2xl font-semibold text-[#1C2621]">
              {formatINR(product.price)}
            </span>
            <span className="ml-1.5 hidden sm:inline text-[10px] text-[#4A5951]">
              {view.unit}
            </span>
          </div>
          <span className="inline-flex items-center gap-0.5 text-[10px] text-[#4A5951]">
            <Leaf className="h-3 w-3 text-[#0C472D]" strokeWidth={1.5} />
            {t.organic}
          </span>
        </div>

        <div className="mt-2.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={view.displayName}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DCD6C8] bg-[#F7F5EE] text-[#0C472D] transition-colors hover:border-[#0C472D] hover:bg-[#EDEAE0] sm:w-auto sm:gap-1 sm:px-3"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span className="hidden sm:inline text-[11px] font-medium">{t.care}</span>
          </button>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0C472D] px-3 text-[11px] font-semibold text-[#F7F5EE] transition-colors hover:bg-[#083521]"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.5} />
            <span>{t.addToBag}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
