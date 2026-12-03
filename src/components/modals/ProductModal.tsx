import React, { useEffect, useState } from 'react';
import {
  Check,
  Droplets,
  Leaf,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Stethoscope,
  Sun,
  Truck,
} from 'lucide-react';
import { localizeProduct } from '../../i18n/catalogHi';
import { useLanguage } from '../../i18n/LanguageContext';
import { UI_TEXT } from '../../i18n/ui';
import type { Product } from '../../types';
import { formatINR } from '../../utils/format';
import { checkIndianPincode, type PincodeResult } from '../../utils/pincode';
import { ProductPhoto } from '../ProductPhoto';
import { ModalShell } from './ModalShell';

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

  const [pincodeInput, setPincodeInput] = useState('');
  const [pincodeResult, setPincodeResult] = useState<PincodeResult | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setPincodeResult(null);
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

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    setPincodeResult(checkIndianPincode(pincodeInput, Boolean(product.indoreOnly), lang));
  };

  return (
    <ModalShell
      open={Boolean(product)}
      onClose={onClose}
      title={view.displayName}
      subtitle={`${view.secondaryName ? `${view.secondaryName} • ` : ''}${
        product.botanicalName ? `${product.botanicalName} • ` : ''
      }${view.unit}`}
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
                <div>
                  <span className="font-serif text-3xl font-semibold text-[#0C472D]">
                    {formatINR(product.price)}
                  </span>
                  <span className="ml-2 text-xs text-[#4A5951]">{t.gstIncl}</span>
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
                  {t.needHelp} {lang === 'hi' ? view.displayName : product.shortName}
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

        {/* Working 6-Digit Indian Pincode Delivery Checker */}
        <div className="rounded-2xl border border-[#DCD6C8] bg-[#F7F5EE] p-4 sm:p-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0C472D]">
            <Truck className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
            <span>{t.pinTitle}</span>
          </div>

          <form onSubmit={handleCheckPincode} className="mt-3 flex flex-col gap-2.5 sm:flex-row">
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={pincodeInput}
              onChange={(e) => setPincodeInput(e.target.value.replace(/\D/g, ''))}
              placeholder={t.pinPlaceholder}
              className="flex-1 rounded-full border border-[#DCD6C8] bg-[#EDEAE0]/40 px-4 py-2.5 text-xs text-[#1C2621] placeholder:text-[#4A5951]/70 focus:border-[#0C472D] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full border border-[#0C472D] bg-[#F7F5EE] px-5 py-2.5 text-xs font-semibold text-[#0C472D] transition-colors hover:bg-[#0C472D] hover:text-[#F7F5EE]"
            >
              {t.pinBtn}
            </button>
          </form>

          {pincodeResult && (
            <div
              className={`mt-3 flex items-start gap-2.5 rounded-xl border p-3 text-xs ${
                pincodeResult.valid
                  ? 'border-[#0C472D]/25 bg-[#EDEAE0]/60 text-[#1C2621]'
                  : 'border-[#8E1B24]/30 bg-[#8E1B24]/10 text-[#8E1B24]'
              }`}
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0C472D]" strokeWidth={1.5} />
              <div>
                <p className="font-semibold text-[#0C472D]">{pincodeResult.headline}</p>
                <p className="mt-0.5 leading-relaxed text-[#4A5951]">{pincodeResult.detail}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </ModalShell>
  );
};
