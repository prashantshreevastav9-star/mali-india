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
  const [pincodeInput, setPincodeInput] = useState('');
  const [pincodeResult, setPincodeResult] = useState<PincodeResult | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setPincodeResult(null);
    setQuantity(1);
  }, [product?.id]);

  if (!product) {
    return (
      <ModalShell open={false} onClose={onClose} title="">
        <div />
      </ModalShell>
    );
  }

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    setPincodeResult(checkIndianPincode(pincodeInput, Boolean(product.indoreOnly)));
  };

  return (
    <ModalShell
      open={Boolean(product)}
      onClose={onClose}
      title={product.name}
      subtitle={`${product.hindiName ? `${product.hindiName} • ` : ''}${
        product.botanicalName ? `${product.botanicalName} • ` : ''
      }${product.unit}`}
      maxWidthClass="max-w-3xl"
    >
      <div className="space-y-6">
        {/* Top Overview Split */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
          <div className="sm:col-span-5 flex flex-col items-center justify-between gap-3 rounded-t-[130px] rounded-b-2xl border border-[#DCD6C8] bg-[#EDEAE0]/60 p-3">
            <div className="aspect-square w-full overflow-hidden rounded-t-[120px] rounded-b-xl border border-[#DCD6C8]/80">
              <ProductPhoto
                productId={product.id}
                alt={product.name}
                fallbackIllustration={product.illustration}
                priority
              />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-1 text-[11px] font-medium text-[#0C472D]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.5} />
              100% Chemical-Free Guarantee
            </span>
          </div>

          <div className="sm:col-span-7 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-serif text-3xl font-semibold text-[#0C472D]">
                    {formatINR(product.price)}
                  </span>
                  <span className="ml-2 text-xs text-[#4A5951]">(GST incl.)</span>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                    product.indoreOnly
                      ? 'bg-[#A84A2D]/15 text-[#A84A2D]'
                      : 'bg-[#0C472D]/10 text-[#0C472D]'
                  }`}
                >
                  {product.badge}
                </span>
              </div>

              {/* Plant Environment Badges */}
              {product.isLivePlant && product.sunlight && product.water && (
                <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#DCD6C8] bg-[#EDEAE0]/60 px-2.5 py-1 text-[#1C2621]">
                    <Sun className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                    {product.sunlight}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#DCD6C8] bg-[#EDEAE0]/60 px-2.5 py-1 text-[#1C2621]">
                    <Droplets className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.6} />
                    {product.water}
                  </span>
                  {product.placement && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#DCD6C8] bg-[#EDEAE0]/60 px-2.5 py-1 text-[#4A5951]">
                      Ideal: {product.placement}
                    </span>
                  )}
                </div>
              )}

              <p className="mt-3 text-sm leading-relaxed text-[#1C2621]">{product.description}</p>

              {/* Benefit Tags */}
              {product.tags && product.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {product.tags.map((tag) => (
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
                  {product.isLivePlant ? 'What You Receive' : 'Pure Ingredients & Contents'}
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {product.ingredients.map((ing) => (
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
                <span>Add to Bag • {formatINR(product.price * quantity)}</span>
              </button>
            </div>

            {onBookForProduct && (
              <button
                type="button"
                onClick={() => onBookForProduct(product.shortName)}
                className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#0C472D] hover:underline"
              >
                <Stethoscope className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.5} />
                <span>Need help with {product.shortName}? Book ₹99 Online Checkup →</span>
              </button>
            )}
          </div>
        </div>

        {/* How & When to Use / Plant Care Schedule */}
        <div className="rounded-2xl border border-[#DCD6C8] bg-[#EDEAE0]/45 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-serif text-xl font-semibold text-[#0C472D]">
              {product.isLivePlant
                ? 'Care & Organic Feeding Guide'
                : '“How & When to Use” Dosage Chart'}
            </h4>
            <span className="inline-flex items-center gap-1 text-xs text-[#4A5951]">
              <Leaf className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.5} />
              {product.bestTime}
            </span>
          </div>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#DCD6C8] text-[11px] uppercase tracking-wider text-[#4A5951]">
                  <th className="py-2 pr-3 font-semibold">Aspect / Pot Size</th>
                  <th className="py-2 pr-3 font-semibold">Recommended Practice</th>
                  <th className="py-2 font-semibold">Schedule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCD6C8]/70 text-[#1C2621]">
                {product.dosageGuide.map((row) => (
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
            <span>Check Indian Pincode Delivery Timeline</span>
          </div>

          <form onSubmit={handleCheckPincode} className="mt-3 flex flex-col gap-2.5 sm:flex-row">
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={pincodeInput}
              onChange={(e) => setPincodeInput(e.target.value.replace(/\D/g, ''))}
              placeholder="Enter 6-digit pincode (e.g. 452010 or 411038)"
              className="flex-1 rounded-full border border-[#DCD6C8] bg-[#EDEAE0]/40 px-4 py-2.5 text-xs text-[#1C2621] placeholder:text-[#4A5951]/70 focus:border-[#0C472D] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full border border-[#0C472D] bg-[#F7F5EE] px-5 py-2.5 text-xs font-semibold text-[#0C472D] transition-colors hover:bg-[#0C472D] hover:text-[#F7F5EE]"
            >
              Check Delivery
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
