import React, { useEffect, useState } from 'react';
import {
  Check,
  Droplets,
  Leaf,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Sun,
  Truck,
} from 'lucide-react';
import { CORE_PRODUCTS as PRODUCTS } from '../../data/coreProducts';
import { localizeProduct } from '../../i18n/catalogHi';
import { useLanguage, type Language } from '../../i18n/LanguageContext';
import { UI_TEXT } from '../../i18n/ui';
import type { Product } from '../../types';
import { formatINR } from '../../utils/format';
import { FREE_SHIPPING_THRESHOLD } from '../../utils/shipping';
import { DeliveryRateChecker } from '../DeliveryRateChecker';
import { ProductPhoto } from '../ProductPhoto';
import { ModalShell } from './ModalShell';

const DELIVERY_HINT: Record<Language, { indoreOnly: string; panIndia: string }> = {
  en: {
    indoreOnly:
      'Indore Same-Day / Next-Day Hand Delivery (452xxx) — exact pincode verified at final checkout.',
    panIndia:
      'Pan-India 3–5 day delivery (Same-Day in Indore 452xxx) — pincode & city ETA verified at checkout.',
  },
  hi: {
    indoreOnly:
      'केवल इंदौर (452xxx) में सेम-डे / नेक्स्ट-डे हैंड डिलीवरी — अंतिम चेकआउट पर पिनकोड सत्यापित होता है।',
    panIndia:
      'पैन-इंडिया 3–5 दिन डिलीवरी (इंदौर 452xxx में सेम-डे) — चेकआउट पर पिनकोड व शहर की पुष्टि होगी।',
  },
  hinglish: {
    indoreOnly:
      'Sirf Indore (452xxx) me Same-Day / Next-Day hand delivery — final checkout par pincode verify hota hai.',
    panIndia:
      'Pan-India 3–5 din delivery (Indore 452xxx me Same-Day) — final checkout par pincode aur city verify hogi.',
  },
};

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onBookForProduct?: (productName: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onBookForProduct,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].productModal;

  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id, lang]);

  if (!product) {
    return (
      <ModalShell open={false} onClose={onClose} title="">
        <div />
      </ModalShell>
    );
  }

  const view = localizeProduct(product, lang);
  const subtitleParts = [
    view.secondaryName,
    product.botanicalName,
    view.unit,
  ].filter((part, idx, arr): part is string => Boolean(part) && arr.indexOf(part) === idx);

  return (
    <ModalShell
      open={Boolean(product)}
      onClose={onClose}
      title={view.displayName}
      subtitle={subtitleParts.join(' • ')}
      maxWidthClass="max-w-3xl"
    >
      <div className="space-y-6">
        {/* Top Overview Split */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
          <div className="sm:col-span-5 flex flex-col items-center justify-between gap-3 rounded-t-[130px] rounded-b-2xl border border-[#DCD6C8] bg-[#EDEAE0]/60 p-3">
            <div className="aspect-square w-full overflow-hidden rounded-t-[120px] rounded-b-xl border border-[#DCD6C8]/80">
              <ProductPhoto
                productId={product.id}
                alt={view.displayName}
                fallbackIllustration={product.illustration}
                priority
              />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-1 text-[11px] font-medium text-[#0C472D]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.5} />
              {t.guarantee}
            </span>
          </div>

          <div className="sm:col-span-7 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-serif text-3xl font-semibold text-[#0C472D]">
                    {formatINR(product.price)}
                  </span>
                  {product.compareAtPrice && product.compareAtPrice > product.price && (
                    <>
                      <span className="text-sm font-medium text-[#4A5951]/75 line-through">
                        {formatINR(product.compareAtPrice)}
                      </span>
                      <span className="rounded-full bg-[#DF9D26]/22 px-2.5 py-0.5 text-[11px] font-bold text-[#8A5A00]">
                        {lang === 'hi'
                          ? `₹${product.compareAtPrice - product.price} की बचत`
                          : `Save ${formatINR(product.compareAtPrice - product.price)}`}
                      </span>
                    </>
                  )}
                  <span className="text-xs text-[#4A5951]">{t.gstIncl}</span>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                    product.indoreOnly
                      ? 'bg-[#A84A2D]/15 text-[#A84A2D]'
                      : 'bg-[#0C472D]/10 text-[#0C472D]'
                  }`}
                >
                  {view.badge}
                </span>
              </div>

              {product.category === 'Combo Packs' &&
                product.price * quantity < FREE_SHIPPING_THRESHOLD && (
                  <div className="mt-3 rounded-2xl border border-[#DF9D26]/55 bg-[#FFFDF5] p-3">
                    <div className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-[#A84A2D]">
                      <Sparkles className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.7} />
                      <span>
                        {lang === 'hi'
                          ? 'स्मार्ट बचत टिप — मुफ़्त डिलीवरी पाएं'
                          : lang === 'hinglish'
                            ? 'Smart Choice — ₹49 Delivery Fee Bachayein'
                            : 'Smart Upgrade — Save Delivery Fee'}
                      </span>
                    </div>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-[#4A5951]">
                      {lang === 'hi'
                        ? `₹${product.price * quantity} + ₹49 अनुमानित डिलीवरी के बजाय नीचे से कोई 1 पैक जोड़ें → कुल ₹${FREE_SHIPPING_THRESHOLD}+ और पूरे भारत में मुफ़्त डिलीवरी!`
                        : lang === 'hinglish'
                          ? `${formatINR(product.price * quantity)} + ₹49 shipping dene ke bajaye neeche se 1 extra khaad pack add karein → ₹${FREE_SHIPPING_THRESHOLD}+ par All-India FREE Shipping!`
                          : `Instead of paying ₹49 est. shipping on ${formatINR(product.price * quantity)}, pair 1 non-duplicate pouch below to unlock All-India FREE Shipping at ₹${FREE_SHIPPING_THRESHOLD}+.`}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {['sarso-khali-1kg', 'bone-meal-wood-ash']
                        .map((id) => PRODUCTS.find((p) => p.id === id))
                        .filter((p): p is Product => Boolean(p))
                        .map((addon) => {
                          const av = localizeProduct(addon, lang);
                          return (
                            <button
                              key={addon.id}
                              type="button"
                              onClick={() => {
                                onAddToCart(product, quantity);
                                onAddToCart(addon, 1);
                                onClose();
                              }}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#0C472D]/35 bg-[#F7F5EE] px-3 py-1.5 text-[11px] font-semibold text-[#0C472D] transition-colors hover:bg-[#0C472D] hover:text-[#F7F5EE]"
                            >
                              <span>
                                + {av.displayName} ({formatINR(addon.price)})
                              </span>
                            </button>
                          );
                        })}
                    </div>
                  </div>
                )}

              {/* Plant Environment Badges */}
              {product.isLivePlant && view.sunlight && view.water && (
                <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#DCD6C8] bg-[#EDEAE0]/60 px-2.5 py-1 text-[#1C2621]">
                    <Sun className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                    {view.sunlight}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#DCD6C8] bg-[#EDEAE0]/60 px-2.5 py-1 text-[#1C2621]">
                    <Droplets className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.6} />
                    {view.water}
                  </span>
                  {view.placement && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#DCD6C8] bg-[#EDEAE0]/60 px-2.5 py-1 text-[#4A5951]">
                      {t.idealPrefix} {view.placement}
                    </span>
                  )}
                </div>
              )}

              <p className="mt-3 text-sm leading-relaxed text-[#1C2621]">{view.description}</p>

              {/* Benefit Tags */}
              {view.tags && view.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {view.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#DF9D26]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#1C2621]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Ingredients / Pack Contents */}
              <div className="mt-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#0C472D]">
                  {product.isLivePlant ? t.whatYouReceive : t.ingredientsHeading}
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {view.ingredients.map((ing) => (
                    <li key={ing} className="flex items-start gap-2 text-xs text-[#4A5951]">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0C472D]" strokeWidth={2} />
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-wrap items-center gap-3 border-t border-[#DCD6C8] pt-4">
              <div className="inline-flex items-center rounded-full border border-[#DCD6C8] bg-[#EDEAE0]/50 px-2 py-1">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="h-7 w-7 rounded-full text-sm font-medium text-[#1C2621] hover:bg-[#F7F5EE]"
                >
                  −
                </button>
                <span className="w-8 text-center text-xs font-semibold">{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="h-7 w-7 rounded-full text-sm font-medium text-[#1C2621] hover:bg-[#F7F5EE]"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, quantity);
                  onClose();
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0C472D] px-5 py-3 text-xs font-semibold text-[#F7F5EE] transition-colors hover:bg-[#083521]"
              >
                <ShoppingBag className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
                <span>
                  {t.addToBag} • {formatINR(product.price * quantity)}
                </span>
              </button>
            </div>

            {onBookForProduct && (
              <button
                type="button"
                onClick={() => onBookForProduct(view.displayName)}
                className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#0C472D] hover:underline"
              >
                <Stethoscope className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.5} />
                <span>
                  {t.needHelp} {view.displayName}
                  {t.bookOnlineSuffix}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* How & When to Use / Plant Care Schedule */}
        <div className="rounded-2xl border border-[#DCD6C8] bg-[#EDEAE0]/45 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-serif text-xl font-semibold text-[#0C472D]">
              {product.isLivePlant ? t.careGuideTitle : t.dosageChartTitle}
            </h4>
            <span className="inline-flex items-center gap-1 text-xs text-[#4A5951]">
              <Leaf className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.5} />
              {view.bestTime}
            </span>
          </div>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#DCD6C8] text-[11px] uppercase tracking-wider text-[#4A5951]">
                  <th className="py-2 pr-3 font-semibold">{t.colAspect}</th>
                  <th className="py-2 pr-3 font-semibold">{t.colPractice}</th>
                  <th className="py-2 font-semibold">{t.colSchedule}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCD6C8]/70 text-[#1C2621]">
                {view.dosageGuide.map((row) => (
                  <tr key={row.plantType}>
                    <td className="py-2.5 pr-3 font-medium">{row.plantType}</td>
                    <td className="py-2.5 pr-3 text-[#4A5951]">{row.dosage}</td>
                    <td className="py-2.5 font-medium text-[#0C472D]">{row.frequency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Delivery Rate Checker by City / Pincode + Indore vs Pan-India Note */}
        <div className="space-y-3">
          <DeliveryRateChecker
            items={[{ product, quantity }]}
            subtotal={product.price * quantity}
            compact
          />
          <div className="flex items-center gap-2.5 rounded-2xl border border-[#DCD6C8] bg-[#F7F5EE] px-4 py-3 text-xs text-[#4A5951]">
            <Truck className="h-4 w-4 shrink-0 text-[#DF9D26]" strokeWidth={1.6} />
            <span>
              {product.indoreOnly ? DELIVERY_HINT[lang].indoreOnly : DELIVERY_HINT[lang].panIndia}
            </span>
          </div>
        </div>
      </div>
    </ModalShell>
  );
};
