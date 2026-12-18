import React from 'react';
import { Droplets, Eye, Leaf, ShoppingBag, Sun } from 'lucide-react';
import { localizeProduct } from '../i18n/catalogHi';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/ui';
import type { Product } from '../types';
import { formatINR } from '../utils/format';
import { FREE_SHIPPING_THRESHOLD } from '../utils/shipping';
import { ProductPhoto } from './ProductPhoto';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  priority?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  onAddToCart,
  priority = false,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].productCard;
  const view = localizeProduct(product, lang);

  const savings =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? product.compareAtPrice - product.price
      : 0;
  const amountForFreeShip =
    product.category === 'Combo Packs' && product.price < FREE_SHIPPING_THRESHOLD
      ? FREE_SHIPPING_THRESHOLD - product.price
      : 0;

  return (
    <article
      className={`group courtyard-card courtyard-card-interactive relative flex flex-col justify-between rounded-3xl p-2.5 sm:p-3.5 ${
        product.isPopular
          ? 'border-[#E85A24]/55 shadow-[0_14px_34px_-18px_rgba(232,90,36,0.42)]'
          : ''
      }`}
    >
      <div>
        {/* Jharokha Arch Real Plant Photo Frame */}
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={view.displayName}
          className="relative block aspect-[4/4.3] w-full overflow-hidden rounded-t-[110px] rounded-b-2xl border border-[#D3C5AF]/90 bg-[#E9DEC9]"
        >
          <ProductPhoto
            productId={product.id}
            alt={view.displayName}
            fallbackIllustration={product.illustration}
            priority={priority}
            className="transition-transform duration-500 group-hover:scale-105"
          />

          {product.isPopular && (
            <span className="absolute top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#F3EBDD]/40 bg-[#013230]/95 px-2.5 py-0.5 text-[9px] sm:text-[9.5px] font-semibold uppercase tracking-wider text-[#FF8C5A] shadow-sm backdrop-blur-xs">
              {lang === 'hi'
                ? '★ सबसे पसंदीदा'
                : lang === 'hinglish'
                  ? '★ Smart Buyers Pick'
                  : '★ Most Popular'}
            </span>
          )}

          {/* Subtle bottom vignette for unobstructed pill legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0D1B18]/45 to-transparent"
          />

          {/* Delivery / Badge Pill aligned on wide flat bottom edge */}
          <span
            className={`absolute bottom-2 left-2 max-w-[calc(100%-16px)] truncate rounded-full border px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold tracking-wide backdrop-blur-xs ${
              product.indoreOnly
                ? 'border-[#F3EBDD]/40 bg-[#D14918]/90 text-[#F3EBDD]'
                : 'border-[#D3C5AF]/90 bg-[#F3EBDD]/94 text-[#013230]'
            }`}
          >
            {view.badge}
          </span>

          {/* Benefit Micro-Pill */}
          {view.tags && view.tags[0] && (
            <span className="absolute bottom-2 right-2 hidden sm:inline-flex items-center gap-1 rounded-full bg-[#F3EBDD]/94 px-2 py-0.5 text-[9.5px] font-semibold text-[#0D1B18] backdrop-blur-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#DF9D26]" />
              {view.tags[0]}
            </span>
          )}
        </button>

        {/* Bilingual Metadata */}
        <div className="mt-3 px-0.5 sm:px-1">
          <div className="flex items-center justify-between gap-1 text-[10px] font-medium uppercase tracking-wider text-[#405651]">
            <span className="truncate">{view.categoryLabel}</span>
          </div>

          <h3 className="mt-1 font-serif text-base sm:text-lg font-semibold leading-snug text-[#013230]">
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="text-left hover:underline line-clamp-2"
            >
              {view.displayName}
            </button>
          </h3>

          {view.secondaryName && (
            <p className="mt-0.5 text-[11px] font-medium text-[#D14918] truncate">
              {view.secondaryName}
            </p>
          )}

          {/* Care Micro-Specs for Live Plants OR Tagline for Store Items */}
          {product.isLivePlant && view.sunlight && view.water ? (
            <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[10px] text-[#405651]">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#D3C5AF] bg-[#F3EBDD] px-2 py-0.5">
                <Sun className="h-2.5 w-2.5 text-[#DF9D26]" strokeWidth={1.75} />
                {view.sunlight}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#D3C5AF] bg-[#F3EBDD] px-2 py-0.5">
                <Droplets className="h-2.5 w-2.5 text-[#013230]" strokeWidth={1.75} />
                {view.water}
              </span>
            </div>
          ) : (
            <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-[#405651]">
              {view.tagline}
            </p>
          )}
        </div>
      </div>

      {/* Price + Mobile-First Actions */}
      <div className="mt-3 border-t border-[#D3C5AF] px-0.5 pt-3 sm:px-1">
        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-1.5">
              <span className="font-serif text-xl sm:text-2xl font-semibold text-[#0D1B18]">
                {formatINR(product.price)}
              </span>
              {savings > 0 && product.compareAtPrice && (
                <span className="text-[11px] sm:text-xs font-medium text-[#405651]/75 line-through">
                  {formatINR(product.compareAtPrice)}
                </span>
              )}
              {savings > 0 && (
                <span className="rounded-full bg-[#E85A24]/15 px-1.5 py-0.5 text-[9px] sm:text-[9.5px] font-bold text-[#C44214]">
                  {lang === 'hi'
                    ? `₹${savings} बचत`
                    : `Save ${formatINR(savings)}`}
                </span>
              )}
            </div>
            <span className="hidden sm:inline text-[10px] text-[#405651]">
              {view.unit}
            </span>
          </div>
          <span className="shrink-0 inline-flex items-center gap-0.5 text-[10px] text-[#405651]">
            <Leaf className="h-3 w-3 text-[#013230]" strokeWidth={1.5} />
            {t.organic}
          </span>
        </div>

        {amountForFreeShip > 0 && (
          <p className="mt-1.5 rounded-lg border border-[#DF9D26]/40 bg-[#FFFDF5] px-2 py-1 text-[9.5px] sm:text-[10px] font-medium leading-tight text-[#8A5A00]">
            {lang === 'hi'
              ? `+${formatINR(amountForFreeShip)} जोड़ें → मुफ़्त डिलीवरी!`
              : lang === 'hinglish'
                ? `+${formatINR(amountForFreeShip)} add karein → FREE Shipping!`
                : `Add ${formatINR(amountForFreeShip)}+ → Unlock FREE Ship!`}
          </p>
        )}

        <div className="mt-2.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={view.displayName}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D3C5AF] bg-[#F3EBDD] text-[#013230] transition-colors hover:border-[#013230] hover:bg-[#E9DEC9] sm:w-auto sm:gap-1 sm:px-3"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span className="hidden sm:inline text-[11px] font-medium">{t.care}</span>
          </button>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#013230] px-3 text-[11px] font-semibold text-[#F3EBDD] transition-colors hover:bg-[#E85A24] hover:text-[#FFFDF8]"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#FF8C5A] group-hover:text-[#FFFDF8] transition-colors" strokeWidth={1.5} />
            <span>{t.addToBag}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
