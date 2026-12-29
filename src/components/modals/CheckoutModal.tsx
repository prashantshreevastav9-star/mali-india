import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CreditCard,
  Loader2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { localizeProduct } from '../../i18n/catalogHi';
import { useLanguage, type Language } from '../../i18n/LanguageContext';
import { UI_TEXT } from '../../i18n/ui';
import type { CartItem } from '../../types';
import {
  createOrderApi,
  DEFAULT_PAYMENT_CONFIG,
  prefetchFormToken,
  type PaymentConfig,
} from '../../utils/api';
import { formatINR } from '../../utils/format';
import {
  isValidAddressText,
  isValidIndianMobile,
  isValidPersonName,
  validateUpiUtrInput,
} from '../../utils/validation';
import {
  lookupIndianPincode,
  type PincodeResult,
} from '../../utils/pincode';
import {
  calculateShippingQuote,
  formatShippingZoneSummary,
  FREE_SHIPPING_THRESHOLD,
} from '../../utils/shipping';
import {
  CHECKOUT_DRAFT_KEY,
  clearFormDraft,
  readFormDraft,
  readSavedShippingLocation,
  saveShippingLocation,
  writeFormDraft,
} from '../../utils/shippingPrefs';
import { buildOrderWhatsApp } from '../../utils/whatsapp';
import { DpdpConsentCheckbox, DPDP_CONSENT_ERROR } from '../DpdpConsentCheckbox';
import { UpiGatewayLiveCard } from '../UpiGatewayLiveCard';
import { UpiPreferenceBox, type UpiAppOption } from '../UpiPreferenceBox';
import { ModalShell } from './ModalShell';

const PIN_CHECKING_COPY: Record<Language, string> = {
  en: 'Verifying pincode & city via India Post...',
  hi: 'इंडिया पोस्ट से पिनकोड व शहर की जांच हो रही है...',
  hinglish: 'India Post se pincode aur city verify ho rahi hai...',
};

const ORDER_SAVED_COPY: Record<Language, { saved: string; trackBtn: string }> = {
  en: { saved: 'Order saved in Mali India system', trackBtn: 'Track Order' },
  hi: { saved: 'ऑर्डर माली इंडिया सिस्टम में सुरक्षित हो गया', trackBtn: 'ऑर्डर ट्रैक करें' },
  hinglish: { saved: 'Order Mali India system me save ho gaya hai', trackBtn: 'Order Track Karein' },
};

interface CheckoutModalProps {
  open: boolean;
  items: CartItem[];
  paymentConfig?: PaymentConfig;
  onClose: () => void;
  onOrderConfirmed: () => void;
}

interface ConfirmedOrderSnapshot {
  orderId: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  paymentMethod: string;
  upiApp?: string;
  upiUtr?: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  baseShipping?: number;
  total: number;
  serverSaved?: boolean;
  createdAt?: string;
}

interface CheckoutDraft extends Record<string, unknown> {
  customerName: string;
  phone: string;
  address: string;
  city: string;
  stateName: string;
  pincode: string;
  paymentModeIndex: 0 | 1;
  upiApp: UpiAppOption;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  open,
  items,
  paymentConfig = DEFAULT_PAYMENT_CONFIG,
  onClose,
  onOrderConfirmed,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].checkout;
  const initialDraft = useMemo(() => readFormDraft<CheckoutDraft>(CHECKOUT_DRAFT_KEY), []);
  const initialShipLoc = useMemo(() => readSavedShippingLocation(), []);

  const [customerName, setCustomerName] = useState(initialDraft.customerName ?? '');
  const [phone, setPhone] = useState(initialDraft.phone ?? '');
  const [address, setAddress] = useState(initialDraft.address ?? '');
  const [city, setCity] = useState(initialDraft.city ?? initialShipLoc.city ?? '');
  const [stateName, setStateName] = useState(initialDraft.stateName ?? initialShipLoc.stateName ?? '');
  const [pincode, setPincode] = useState(initialDraft.pincode ?? initialShipLoc.pincode ?? '');
  const [paymentModeIndex, setPaymentModeIndex] = useState<0 | 1>(
    initialDraft.paymentModeIndex === 1 ? 1 : 0
  );
  const [upiApp, setUpiApp] = useState<UpiAppOption>(initialDraft.upiApp ?? 'PhonePe');
  const [upiUtr, setUpiUtr] = useState('');
  const [botTrap, setBotTrap] = useState('');
  const [dpdpConsent, setDpdpConsent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [networkFallbackUrl, setNetworkFallbackUrl] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrderSnapshot | null>(null);
  const [pinLookup, setPinLookup] = useState<{ code: string; result: PincodeResult } | null>(null);
  const [pinLoading, setPinLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const lastAutoCityRef = useRef('');
  const lastAutoStateRef = useRef('');

  useEffect(() => {
    if (open && items.length > 0) {
      setConfirmedOrder(null);
      setErrorMsg(null);
      setNetworkFallbackUrl(null);
      setUpiUtr('');
      setDpdpConsent(false);
      const saved = readSavedShippingLocation();
      if (saved.pincode) {
        setPincode((prev) => prev || saved.pincode || '');
      }
      if (saved.city) {
        setCity((prev) => prev || saved.city || '');
        if (!lastAutoCityRef.current) lastAutoCityRef.current = saved.city;
      }
      if (saved.stateName) {
        setStateName((prev) => prev || saved.stateName || '');
        if (!lastAutoStateRef.current) lastAutoStateRef.current = saved.stateName;
      }
    }
  }, [open, items.length]);

  const subtotal = items.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  const shipQuote = useMemo(
    () =>
      calculateShippingQuote({
        items,
        subtotal,
        location: {
          pincode,
          city,
          stateName,
          address,
        },
        lang,
      }),
    [items, subtotal, pincode, city, stateName, address, lang]
  );
  const shipping = shipQuote.finalShippingFee;
  const total = subtotal + shipping;
  const hasIndoreOnlyItem = items.some((entry) => entry.product.indoreOnly);
  const shipSummary = formatShippingZoneSummary(shipQuote, lang);

  useEffect(() => {
    const clean = pincode.trim();
    if (clean.length !== 6) {
      setPinLookup(null);
      setPinLoading(false);
      return;
    }

    const controller = new AbortController();
    setPinLoading(true);

    lookupIndianPincode(clean, hasIndoreOnlyItem, lang, controller.signal)
      .then((result) => {
        if (controller.signal.aborted) return;
        setPinLookup({ code: clean, result });
        setPinLoading(false);

        const prevAutoCity = lastAutoCityRef.current.trim().toLowerCase();
        const prevAutoState = lastAutoStateRef.current.trim().toLowerCase();
        if (result.valid) {
          if (result.city) {
            setCity((prev) =>
              !prev.trim() || prev.trim().toLowerCase() === prevAutoCity ? result.city! : prev
            );
            lastAutoCityRef.current = result.city;
          }
          if (result.state) {
            setStateName((prev) =>
              !prev.trim() || prev.trim().toLowerCase() === prevAutoState ? result.state! : prev
            );
            lastAutoStateRef.current = result.state;
          }
        } else {
          setCity((prev) => (prev.trim().toLowerCase() === prevAutoCity ? '' : prev));
          setStateName((prev) => (prev.trim().toLowerCase() === prevAutoState ? '' : prev));
          lastAutoCityRef.current = '';
          lastAutoStateRef.current = '';
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setPinLoading(false);
        }
      });

    return () => controller.abort();
  }, [pincode, hasIndoreOnlyItem, lang]);

  const pinCheck = pincode.length === 6 && pinLookup?.code === pincode ? pinLookup.result : null;

  useEffect(() => {
    if (open) void prefetchFormToken();
  }, [open]);

  useEffect(() => {
    if (!open || confirmedOrder) return;
    writeFormDraft<CheckoutDraft>(CHECKOUT_DRAFT_KEY, {
      customerName,
      phone,
      address,
      city,
      stateName,
      pincode,
      paymentModeIndex,
      upiApp,
    });
  }, [
    open,
    confirmedOrder,
    customerName,
    phone,
    address,
    city,
    stateName,
    pincode,
    paymentModeIndex,
    upiApp,
  ]);

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    if (!isValidPersonName(customerName)) {
      setErrorMsg(t.errName);
      return;
    }
    if (!isValidIndianMobile(phone)) {
      setErrorMsg(t.errPhone);
      return;
    }

    const cleanPin = pincode.trim();
    let check: PincodeResult;
    if (pinLookup?.code === cleanPin) {
      check = pinLookup.result;
    } else {
      setSubmitting(true);
      check = await lookupIndianPincode(cleanPin, hasIndoreOnlyItem, lang);
      setPinLookup({ code: cleanPin, result: check });
      setSubmitting(false);
    }

    if (!check.valid) {
      setErrorMsg(check.headline);
      return;
    }
    if (hasIndoreOnlyItem && !check.isIndore) {
      setErrorMsg(t.errIndorePin);
      return;
    }

    const resolvedCity = city.trim() || check.city || '';
    const resolvedState = stateName.trim() || check.state || '';
    if (!isValidAddressText(address) || !resolvedCity || !resolvedState) {
      setErrorMsg(t.errAddr);
      return;
    }
    if (!dpdpConsent) {
      setErrorMsg(DPDP_CONSENT_ERROR[lang]);
      return;
    }

    const paymentMethod = t.payModes[paymentModeIndex];
    const cleanUpiApp = paymentModeIndex === 0 ? upiApp : undefined;
    const utrCheck = paymentModeIndex === 0 ? validateUpiUtrInput(upiUtr) : { valid: true, normalized: null };
    if (!utrCheck.valid) {
      setErrorMsg(utrCheck.reason || 'Please enter a valid 12-digit UPI UTR reference.');
      return;
    }
    const cleanUpiUtr = utrCheck.normalized ?? undefined;

    setNetworkFallbackUrl(null);
    setSubmitting(true);
    const apiRes = await createOrderApi({
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: resolvedCity,
      stateName: resolvedState,
      pincode: cleanPin,
      paymentMode: paymentMethod,
      upiApp: cleanUpiApp,
      upiUtr: cleanUpiUtr,
      _hp: botTrap || undefined,
      items: items.map((entry) => ({
        productId: entry.product.id,
        quantity: entry.quantity,
      })),
    });
    setSubmitting(false);

    if (!apiRes.ok || !apiRes.data) {
      if (apiRes.unavailable) {
        setNetworkFallbackUrl(
          buildOrderWhatsApp({
            orderId: 'WA-DIRECT',
            customerName: customerName.trim(),
            phone: phone.trim(),
            address: address.trim(),
            city: `${resolvedCity}, ${resolvedState}`,
            pincode: cleanPin,
            paymentMethod,
            upiApp: cleanUpiApp,
            upiUtr: cleanUpiUtr,
            items: [...items],
            subtotal,
            shipping,
            baseShipping: shipQuote.baseShippingFee,
            total,
            lang,
          })
        );
        setErrorMsg(
          lang === 'hi'
            ? 'नेटवर्क समस्या के कारण ऑर्डर सर्वर तक नहीं पहुंच सका — आपका बैग सुरक्षित है। कृपया पुनः प्रयास करें या सीधे WhatsApp पर ऑर्डर भेजें।'
            : lang === 'hinglish'
              ? 'Network issue ke karan order server par save nahi ho paya — aapka cart abhi safe hai. Kripya retry karein ya neeche direct WhatsApp par order bhejein.'
              : 'Network issue prevented saving your order to the server (your bag is safe). Please retry or send your order directly on WhatsApp.'
        );
        return;
      }
      setErrorMsg(apiRes.error || 'Could not log your order. Please verify details.');
      return;
    }

    const productMap = new Map(PRODUCTS.map((p) => [p.id, p]));
    const snapshot: ConfirmedOrderSnapshot = {
      orderId: apiRes.data.order.orderId,
      customerName: apiRes.data.order.customerName,
      phone: apiRes.data.order.phone,
      address: apiRes.data.order.address,
      city: apiRes.data.order.city,
      pincode: apiRes.data.order.pincode,
      paymentMethod: apiRes.data.order.paymentMethod,
      upiApp: apiRes.data.order.upiApp,
      upiUtr: apiRes.data.order.upiUtr,
      items: apiRes.data.order.items
        .map((srv) => {
          const prod = productMap.get(srv.productId);
          return prod ? { product: prod, quantity: srv.quantity } : null;
        })
        .filter((x): x is CartItem => x !== null),
      subtotal: apiRes.data.order.subtotal,
      shipping: apiRes.data.order.shipping,
      baseShipping: apiRes.data.order.baseShipping ?? shipQuote.baseShippingFee,
      total: apiRes.data.order.total,
      serverSaved: apiRes.data.serverSaved,
      createdAt: apiRes.data.order.createdAt,
    };

    saveShippingLocation({
      pincode: cleanPin,
      city: resolvedCity,
      stateName: resolvedState,
      address: address.trim(),
    });
    clearFormDraft(CHECKOUT_DRAFT_KEY);
    setErrorMsg(null);
    setNetworkFallbackUrl(null);
    setConfirmedOrder(snapshot);
    onOrderConfirmed();
  };

  const whatsappSummaryUrl = confirmedOrder ? buildOrderWhatsApp({ ...confirmedOrder, lang }) : '';

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={confirmedOrder ? t.titleDone : t.titleForm}
      subtitle={confirmedOrder ? t.subDone : t.subForm}
    >
      {!confirmedOrder ? (
        <form onSubmit={handleSubmitOrder} className="space-y-5">
          <input
            type="text"
            name="website"
            value={botTrap}
            onChange={(e) => setBotTrap(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="sr-only"
          />
          {/* Compact Bag Summary */}
          <div className="rounded-2xl border border-[#DCD6C8] bg-[#EDEAE0]/55 p-4 text-xs">
            <div className="flex items-center justify-between font-semibold text-[#0C472D]">
              <span>
                {items.reduce((a, b) => a + b.quantity, 0)} {t.itemsInBag}
              </span>
              <span className="font-serif text-lg">{formatINR(total)}</span>
            </div>
            <p className="mt-1 flex flex-wrap items-center gap-1.5 text-[#4A5951]">
              <span>
                {t.subtotal} {formatINR(subtotal)} + {t.shippingWord}:
              </span>
              {shipping === 0 ? (
                <span className="inline-flex items-center gap-1 font-semibold text-[#0C472D]">
                  <span className="line-through font-normal text-[#4A5951]">
                    {formatINR(shipQuote.baseShippingFee)}
                  </span>
                  <span>{UI_TEXT[lang].cart.free}</span>
                </span>
              ) : (
                <span className="font-semibold text-[#0C472D]">
                  {formatINR(shipping)}
                  {!shipQuote.locationKnown ? ' (Est.)' : ''}
                </span>
              )}
              <span>{t.gstIncl}</span>
            </p>
            <p
              className={`mt-2 rounded-xl px-2.5 py-1.5 text-[11px] font-medium ${
                shipQuote.qualifiesFree
                  ? 'bg-[#0C472D]/10 text-[#0C472D]'
                  : 'bg-[#F7F5EE] text-[#4A5951] border border-[#DCD6C8]'
              }`}
            >
              {shipQuote.locationKnown
                ? shipSummary.savingsLine
                : lang === 'hi'
                  ? `आपका पता, शहर या पिनकोड भरने पर सही डिलीवरी शुल्क अपने आप दिखेगा • ₹${FREE_SHIPPING_THRESHOLD}+ पर पूरे भारत में मुफ़्त।`
                  : lang === 'hinglish'
                    ? `Apna address, city ya pincode dalte hi exact delivery charge automatically calculate ho jayega • ₹${FREE_SHIPPING_THRESHOLD}+ par All-India FREE!`
                    : `Delivery fee auto-calculates from your city, state & pincode below • Free All-India at ₹${FREE_SHIPPING_THRESHOLD}+.`}
            </p>
          </div>

          {/* Customer & Address Fields */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label htmlFor="checkout-name" className="block text-xs font-medium text-[#1C2621]">
                {t.nameLabel}
              </label>
              <input
                id="checkout-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder={t.namePlaceholder}
                className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="checkout-phone" className="block text-xs font-medium text-[#1C2621]">
                {t.phoneLabel}
              </label>
              <input
                id="checkout-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.phonePlaceholder}
                className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="checkout-address" className="block text-xs font-medium text-[#1C2621]">
              {t.addressLabel}
            </label>
            <input
              id="checkout-address"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder={t.addressPlaceholder}
              className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div>
              <label htmlFor="checkout-pin" className="block text-xs font-medium text-[#1C2621]">
                {t.pinLabel}
              </label>
              <input
                id="checkout-pin"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                placeholder={t.pinPlaceholder}
                className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="checkout-city" className="block text-xs font-medium text-[#1C2621]">
                {t.cityLabel}
              </label>
              <input
                id="checkout-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder={t.cityPlaceholder}
                className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="checkout-state" className="block text-xs font-medium text-[#1C2621]">
                {t.stateLabel}
              </label>
              <input
                id="checkout-state"
                type="text"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                placeholder={t.statePlaceholder}
                className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
              />
            </div>
          </div>

          {pinLoading && (
            <div className="flex items-center gap-2 rounded-xl border border-[#DCD6C8] bg-[#EDEAE0]/50 px-3.5 py-2.5 text-xs text-[#4A5951]">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#0C472D]" strokeWidth={1.8} />
              <span>{PIN_CHECKING_COPY[lang]}</span>
            </div>
          )}

          {!pinLoading && pinCheck && (
            <div
              className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs ${
                !pinCheck.valid || (hasIndoreOnlyItem && !pinCheck.isIndore)
                  ? 'border-[#8E1B24]/30 bg-[#8E1B24]/10 text-[#8E1B24]'
                  : 'border-[#0C472D]/25 bg-[#EDEAE0]/50 text-[#1C2621]'
              }`}
            >
              {!pinCheck.valid || (hasIndoreOnlyItem && !pinCheck.isIndore) ? (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8E1B24]" strokeWidth={1.6} />
              ) : (
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0C472D]" strokeWidth={1.6} />
              )}
              <div>
                <p
                  className={`font-semibold ${
                    !pinCheck.valid || (hasIndoreOnlyItem && !pinCheck.isIndore)
                      ? 'text-[#8E1B24]'
                      : 'text-[#0C472D]'
                  }`}
                >
                  {pinCheck.headline}
                </p>
                <p className="mt-0.5 leading-relaxed text-[#4A5951]">{pinCheck.detail}</p>
                {pinCheck.valid && hasIndoreOnlyItem && !pinCheck.isIndore && (
                  <p className="mt-1 font-medium text-[#8E1B24]">{t.indoreWarn}</p>
                )}
              </div>
            </div>
          )}

          {/* Live Address-Aware Delivery Charge Calculation Breakdown */}
          {shipQuote.locationKnown && (
            <div
              className={`rounded-2xl border px-4 py-3 text-xs ${
                shipQuote.qualifiesFree
                  ? 'border-[#0C472D]/30 bg-[#0C472D]/8 text-[#0C472D]'
                  : 'border-[#DF9D26]/40 bg-[#FFFDF8] text-[#1C2621]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0C472D]">
                  <Truck className="h-4 w-4 shrink-0 text-[#0C472D]" strokeWidth={1.6} />
                  {shipQuote.zoneLabel}
                </span>
                <span className="font-bold">
                  {shipQuote.qualifiesFree ? (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="line-through text-[#4A5951] font-normal">
                        {formatINR(shipQuote.baseShippingFee)}
                      </span>
                      <span className="rounded-full bg-[#0C472D] px-2 py-0.5 text-[10px] text-[#F7F5EE]">
                        {UI_TEXT[lang].cart.free}
                      </span>
                    </span>
                  ) : (
                    <span className="text-[#0C472D]">
                      {t.shippingWord}: {formatINR(shipQuote.finalShippingFee)}
                    </span>
                  )}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-[#4A5951]">{shipSummary.title}</p>
              <p className="mt-1 flex items-start gap-1.5 text-[11.5px] font-medium text-[#0C472D]">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DF9D26]" strokeWidth={1.6} />
                <span>{shipSummary.savingsLine}</span>
              </p>
            </div>
          )}

          {/* Payment Method Selection */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#0C472D]">
              {t.payModeLabel}
            </label>
            <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {t.payModes.map((method, idx) => {
                const active = paymentModeIndex === idx;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentModeIndex(idx as 0 | 1)}
                    className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-left text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                        : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#1C2621] hover:border-[#0C472D]'
                    }`}
                  >
                    {idx === 0 ? (
                      <CreditCard
                        className={`h-4 w-4 ${active ? 'text-[#DF9D26]' : 'text-[#0C472D]'}`}
                        strokeWidth={1.5}
                      />
                    ) : (
                      <MessageCircle
                        className={`h-4 w-4 ${active ? 'text-[#DF9D26]' : 'text-[#0C472D]'}`}
                        strokeWidth={1.5}
                      />
                    )}
                    <span>{method}</span>
                  </button>
                );
              })}
            </div>

            {paymentModeIndex === 0 && (
              <div className="mt-3">
                <UpiPreferenceBox
                  selectedApp={upiApp}
                  onSelectApp={setUpiApp}
                  amountInr={total}
                  transactionNote="Mali India Order"
                  utrValue={upiUtr}
                  onUtrChange={setUpiUtr}
                  paymentConfig={paymentConfig}
                />
              </div>
            )}
          </div>

          <DpdpConsentCheckbox
            id="checkout-dpdp-consent"
            checked={dpdpConsent}
            onChange={(v) => {
              setDpdpConsent(v);
              if (v && errorMsg === DPDP_CONSENT_ERROR[lang]) setErrorMsg(null);
            }}
            lang={lang}
            purpose="order"
          />

          {errorMsg && (
            <div className="space-y-2 rounded-xl border border-[#8E1B24]/30 bg-[#8E1B24]/10 px-3.5 py-3 text-xs font-medium text-[#8E1B24]">
              <div className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>{errorMsg}</span>
              </div>
              {networkFallbackUrl && (
                <a
                  href={networkFallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0C472D] px-4 py-2 text-[11px] font-semibold text-[#F7F5EE] hover:bg-[#083521]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#DF9D26]" />
                  <span>{t.sendWaPay}</span>
                </a>
              )}
            </div>
          )}

          <div className="flex flex-col gap-3 border-t border-[#DCD6C8] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#4A5951]">
              <ShieldCheck className="h-4 w-4 text-[#0C472D]" strokeWidth={1.5} />
              {t.courierNote}
            </span>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center rounded-full bg-[#0C472D] px-6 py-3 text-xs font-semibold text-[#F7F5EE] hover:bg-[#083521] disabled:opacity-60"
            >
              {t.placeOrder} • {formatINR(total)}
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-5 py-2 text-center">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#0C472D] text-[#DF9D26]">
            <Check className="h-6 w-6" strokeWidth={2} />
          </div>

          <div>
            <span className="rounded-full bg-[#DF9D26]/20 px-3 py-1 text-[11px] font-semibold text-[#1C2621]">
              {t.orderLogged}: {confirmedOrder.orderId}
            </span>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0C472D]">
              {t.oneTapTitle}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4A5951]">
              {t.oneTapBody} ({formatINR(confirmedOrder.total)})
            </p>
            {confirmedOrder.serverSaved && (
              <p className="mt-1 text-[11px] font-medium text-[#0C472D]">
                ✓ {ORDER_SAVED_COPY[lang].saved}
              </p>
            )}
          </div>

          <div className="mx-auto max-w-md rounded-2xl border border-[#DCD6C8] bg-[#EDEAE0]/60 p-4 text-left text-xs text-[#1C2621]">
            <p className="font-semibold text-[#0C472D]">{t.deliveryAddress}</p>
            <p className="mt-1 text-[#4A5951]">
              {confirmedOrder.address}, {confirmedOrder.city} — {confirmedOrder.pincode}
            </p>
            <p className="mt-2 font-semibold text-[#0C472D]">{t.itemsOrdered}</p>
            <ul className="mt-1 space-y-1 text-[#4A5951]">
              {confirmedOrder.items.map((entry) => {
                const view = localizeProduct(entry.product, lang);
                const label = view.displayName;
                return (
                  <li key={entry.product.id} className="flex justify-between">
                    <span>
                      {label} × {entry.quantity}
                    </span>
                    <span className="font-medium text-[#1C2621]">
                      {formatINR(entry.product.price * entry.quantity)}
                    </span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-2 border-t border-[#DCD6C8] pt-2 flex justify-between text-[11px]">
              <span className="text-[#4A5951]">{t.shippingWord}</span>
              <span className="font-semibold text-[#0C472D]">
                {confirmedOrder.shipping === 0 ? (
                  <span>
                    {confirmedOrder.baseShipping && confirmedOrder.baseShipping > 0 && (
                      <span className="mr-1.5 line-through font-normal text-[#4A5951]">
                        {formatINR(confirmedOrder.baseShipping)}
                      </span>
                    )}
                    {UI_TEXT[lang].cart.free} (₹{FREE_SHIPPING_THRESHOLD}+ Order)
                  </span>
                ) : (
                  formatINR(confirmedOrder.shipping)
                )}
              </span>
            </div>
          </div>

          <div className="mx-auto max-w-md space-y-3">
            {confirmedOrder.serverSaved && confirmedOrder.paymentMethod === t.payModes[0] ? (
              <UpiGatewayLiveCard
                kind="order"
                refId={confirmedOrder.orderId}
                phone={confirmedOrder.phone}
                amountInr={confirmedOrder.total}
                initialUtr={confirmedOrder.upiUtr}
                createdAt={confirmedOrder.createdAt}
                paymentConfig={paymentConfig}
              />
            ) : (
              <UpiPreferenceBox
                compact
                amountInr={confirmedOrder.total}
                transactionNote={confirmedOrder.orderId}
                transactionRef={confirmedOrder.orderId}
                paymentConfig={paymentConfig}
              />
            )}
          </div>

          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={whatsappSummaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0C472D] px-6 py-3 text-xs font-medium text-[#F7F5EE] hover:bg-[#083521]"
            >
              <MessageCircle className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
              <span>{t.sendWaPay}</span>
            </a>

            <a
              href={`/track?ref=${encodeURIComponent(confirmedOrder.orderId)}&phone=${encodeURIComponent(confirmedOrder.phone)}`}
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-full border border-[#0C472D] bg-[#F7F5EE] px-5 py-3 text-xs font-medium text-[#0C472D] hover:bg-[#EDEAE0]"
            >
              {ORDER_SAVED_COPY[lang].trackBtn}
            </a>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-full border border-[#DCD6C8] px-6 py-3 text-xs font-medium text-[#1C2621] hover:border-[#0C472D]"
            >
              {t.continueBtn}
            </button>
          </div>
        </div>
      )}
    </ModalShell>
  );
};
