import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Sparkles, Trash2, Truck, X } from 'lucide-react';
import { CORE_PRODUCTS as PRODUCTS } from '../../data/coreProducts';
import { localizeProduct } from '../../i18n/catalogHi';
import { useLanguage, type Language } from '../../i18n/LanguageContext';
import { UI_TEXT } from '../../i18n/ui';
import type { CartItem, Product } from '../../types';
import { formatINR } from '../../utils/format';
import {
  calculateShippingQuote,
  FREE_SHIPPING_THRESHOLD,
  formatShippingZoneSummary,
} from '../../utils/shipping';
import {
  readSavedShippingLocation,
  subscribeShippingLocation,
} from '../../utils/shippingPrefs';
import { DeliveryRateChecker } from '../DeliveryRateChecker';
import { ProductPhoto } from '../ProductPhoto';

export { FREE_SHIPPING_THRESHOLD };

const UPSELL_IDS = [
  'sarso-khali-1kg',
  'bone-meal-wood-ash',
  'combo-pest-ant-shield',
  'cold-pressed-neem-oil',
  'vermicompost-neem-blend',
];

const UPSELL_LABELS: Record<Language, string> = {
  en: `Quick Add to Unlock FREE ₹${FREE_SHIPPING_THRESHOLD}+ Shipping`,
  hi: `₹${FREE_SHIPPING_THRESHOLD}+ मुफ्त डिलीवरी के लिए तुरंत जोड़ें`,
  hinglish: `₹${FREE_SHIPPING_THRESHOLD}+ Free Shipping Ke Liye Quick Add Karein`,
};

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onAddProduct?: (product: Product) => void;
  onProceedToCheckout: () => void;
  onBrowseShop: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onAddProduct,
  onProceedToCheckout,
  onBrowseShop,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].cart;
  const [shipLoc, setShipLoc] = useState(() => readSavedShippingLocation());

  useEffect(() => subscribeShippingLocation(setShipLoc), []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipQuote = useMemo(
    () =>
      calculateShippingQuote({
        items,
        subtotal,
        location: shipLoc,
        lang,
      }),
    [items, subtotal, shipLoc, lang]
  );
  const qualifiesFreeShipping = shipQuote.qualifiesFree;
  const shipping = shipQuote.finalShippingFee;
  const total = subtotal + shipping;
  const remainingForFree = shipQuote.amountForFree;
  const cartIds = new Set(items.map((item) => item.product.id));
  const upsellProducts = UPSELL_IDS.filter((id) => !cartIds.has(id))
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p))
    .sort((a, b) => {
      const aUnlocks = a.price >= remainingForFree ? 1 : 0;
      const bUnlocks = b.price >= remainingForFree ? 1 : 0;
      if (aUnlocks !== bUnlocks) return bUnlocks - aUnlocks;
      return Math.abs(a.price - remainingForFree) - Math.abs(b.price - remainingForFree);
    })
    .slice(0, 3);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const shippingNotice = formatShippingZoneSummary(shipQuote, lang);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={t.title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1C2621]/50 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#DCD6C8] bg-[#F7F5EE] text-[#1C2621]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#DCD6C8] bg-[#EDEAE0]/60 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#0C472D]" strokeWidth={1.5} />
                <div>
                  <h2 className="font-serif text-xl font-semibold text-[#0C472D]">{t.title}</h2>
                  <p className="text-[11px] text-[#4A5951]">
                    {items.reduce((acc, i) => acc + i.quantity, 0)} {t.itemsSuffix}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping cart"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCD6C8] bg-[#F7F5EE] text-[#4A5951] hover:border-[#0C472D] hover:text-[#0C472D]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Free Shipping Progress Bar */}
            <div className="border-b border-[#DCD6C8] bg-[#EDEAE0]/35 px-5 py-3">
              <div className="flex items-center gap-2 text-xs text-[#1C2621]">
                <Truck className="h-4 w-4 shrink-0 text-[#0C472D]" strokeWidth={1.5} />
                {items.length === 0 ? (
                  <span>{t.emptyFreeShip}</span>
                ) : qualifiesFreeShipping ? (
                  <span className="font-medium text-[#0C472D]">{t.unlockedFreeShip}</span>
                ) : (
                  <span>
                    {t.addWord}{' '}
                    <strong className="text-[#0C472D]">{formatINR(remainingForFree)}</strong>{' '}
                    {t.moreForFree}
                  </span>
                )}
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#DCD6C8]">
                <div
                  className="h-full rounded-full bg-[#0C472D] transition-all duration-300"
                  style={{ width: `${items.length === 0 ? 0 : progressPct}%` }}
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#DCD6C8] bg-[#EDEAE0]">
                    <ShoppingBag className="h-7 w-7 text-[#4A5951]" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-[#0C472D]">
                    {t.emptyTitle}
                  </h3>
                  <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#4A5951]">
                    {t.emptyDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBrowseShop();
                    }}
                    className="mt-5 rounded-full bg-[#0C472D] px-5 py-2.5 text-xs font-medium text-[#F7F5EE] hover:bg-[#083521]"
                  >
                    {t.browseBtn}
                  </button>
                </div>
              ) : (
                <>
                  <ul className="divide-y divide-[#DCD6C8]">
                  {items.map(({ product, quantity }) => {
                    const view = localizeProduct(product, lang);
                    const title = view.displayName;
                    return (
                      <li key={product.id} className="flex gap-3.5 py-4">
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#DCD6C8] bg-[#EDEAE0]/50">
                          <ProductPhoto
                            productId={product.id}
                            alt={title}
                            fallbackIllustration={product.illustration}
                          />
                        </div>

                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-serif text-base font-semibold leading-snug text-[#0C472D]">
                                {title}
                              </h4>
                              <p className="text-[11px] text-[#4A5951]">
                                {formatINR(product.price)}
                                {product.compareAtPrice && product.compareAtPrice > product.price && (
                                  <span className="ml-1 line-through opacity-65">
                                    {formatINR(product.compareAtPrice)}
                                  </span>
                                )}{' '}
                                • {view.unit}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(product.id)}
                              aria-label={`Remove ${title}`}
                              className="rounded-full p-1 text-[#4A5951] hover:bg-[#EDEAE0] hover:text-[#8E1B24]"
                            >
                              <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                            </button>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-[#DCD6C8] bg-[#F7F5EE]">
                              <button
                                type="button"
                                aria-label={`Decrease quantity of ${title}`}
                                onClick={() => onUpdateQuantity(product.id, -1)}
                                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#1C2621] hover:bg-[#EDEAE0]"
                              >
                                <Minus className="h-3 w-3" strokeWidth={1.75} />
                              </button>
                              <span className="w-7 text-center text-xs font-semibold">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                aria-label={`Increase quantity of ${title}`}
                                onClick={() => onUpdateQuantity(product.id, 1)}
                                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#1C2621] hover:bg-[#EDEAE0]"
                              >
                                <Plus className="h-3 w-3" strokeWidth={1.75} />
                              </button>
                            </div>

                            <span className="font-serif text-lg font-semibold text-[#1C2621]">
                              {formatINR(product.price * quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                  <div className="mt-4">
                    <DeliveryRateChecker
                      items={items}
                      subtotal={subtotal}
                      compact
                      onLocationResolved={setShipLoc}
                    />
                  </div>
                </>
              )}
            </div>

            {/* Cart Footer Totals + Free-Shipping Upsell */}
            {items.length > 0 && (
              <div className="border-t border-[#DCD6C8] bg-[#EDEAE0]/55 px-5 py-4 space-y-3">
                {remainingForFree > 0 && onAddProduct && upsellProducts.length > 0 && (
                  <div className="rounded-2xl border border-[#DF9D26]/45 bg-[#FFFDF8] p-3">
                    <div className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-[#A84A2D]">
                      <Sparkles className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.7} />
                      <span>
                        {lang === 'hi'
                          ? `${formatINR(remainingForFree)} और जोड़कर ${formatINR(shipQuote.baseShippingFee)} डिलीवरी बचाएं`
                          : lang === 'hinglish'
                            ? `${formatINR(remainingForFree)} add karke ${formatINR(shipQuote.baseShippingFee)} shipping bachayein`
                            : `${UPSELL_LABELS[lang]} (Save ${formatINR(shipQuote.baseShippingFee)})`}
                      </span>
                    </div>
                    <div className="mt-2 flex gap-1.5 overflow-x-auto no-scrollbar">
                      {upsellProducts.map((up) => {
                        const upView = localizeProduct(up, lang);
                        return (
                          <button
                            key={up.id}
                            type="button"
                            onClick={() => onAddProduct(up)}
                            className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-[#0C472D]/30 bg-[#F7F5EE] px-2.5 py-1 text-[11px] font-semibold text-[#0C472D] hover:bg-[#0C472D] hover:text-[#F7F5EE] transition-colors"
                          >
                            <span>+ {upView.displayName}</span>
                            <span className="text-[#DF9D26] font-bold">
                              {formatINR(up.price)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#4A5951]">
                    <span>{t.subtotal}</span>
                    <span className="font-medium text-[#1C2621]">{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#4A5951]">
                    <span>
                      {t.shipping}
                      {shipQuote.locationKnown && shipQuote.detectedPlace
                        ? ` (${shipQuote.detectedPlace})`
                        : ''}
                    </span>
                    <span className="font-medium text-[#0C472D]">
                      {shipping === 0 ? (
                        <span className="inline-flex items-center gap-1.5">
                          <span className="line-through text-[#4A5951] font-normal">
                            {formatINR(shipQuote.baseShippingFee)}
                          </span>
                          <span className="font-bold text-[#0C472D]">{t.free}</span>
                        </span>
                      ) : shipQuote.locationKnown ? (
                        formatINR(shipping)
                      ) : (
                        `${formatINR(shipping)} (Est.)`
                      )}
                    </span>
                  </div>
                  {qualifiesFreeShipping && (
                    <p className="rounded-xl bg-[#0C472D]/8 px-2.5 py-1.5 text-[11px] font-medium text-[#0C472D]">
                      {shippingNotice.savingsLine}
                    </p>
                  )}
                  <div className="flex justify-between border-t border-[#DCD6C8] pt-2 text-sm font-semibold text-[#0C472D]">
                    <span>{t.totalPayable}</span>
                    <span className="font-serif text-xl">{formatINR(total)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onProceedToCheckout}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0C472D] px-6 py-3.5 text-xs font-semibold tracking-wide text-[#F7F5EE] transition-colors hover:bg-[#083521]"
                >
                  <span>{t.checkoutBtn}</span>
                  <ArrowRight className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
