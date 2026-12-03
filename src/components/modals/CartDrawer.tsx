import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { localizeProduct } from '../../i18n/catalogHi';
import { useLanguage } from '../../i18n/LanguageContext';
import { UI_TEXT } from '../../i18n/ui';
import type { CartItem } from '../../types';
import { formatINR } from '../../utils/format';
import { ProductPhoto } from '../ProductPhoto';

export const FREE_SHIPPING_THRESHOLD = 499;
export const STANDARD_SHIPPING_FEE = 59;

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
  onBrowseShop: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onBrowseShop,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].cart;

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
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shipping = items.length === 0 || qualifiesFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shipping;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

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
                <ul className="divide-y divide-[#DCD6C8]">
                  {items.map(({ product, quantity }) => {
                    const view = localizeProduct(product, lang);
                    const title = lang === 'hi' ? view.displayName : product.shortName;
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
                                {formatINR(product.price)} • {view.unit}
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
              )}
            </div>

            {/* Cart Footer Totals */}
            {items.length > 0 && (
              <div className="border-t border-[#DCD6C8] bg-[#EDEAE0]/55 px-5 py-4 space-y-3">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#4A5951]">
                    <span>{t.subtotal}</span>
                    <span className="font-medium text-[#1C2621]">{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#4A5951]">
                    <span>{t.shipping}</span>
                    <span className="font-medium text-[#0C472D]">
                      {shipping === 0 ? t.free : formatINR(shipping)}
                    </span>
                  </div>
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
