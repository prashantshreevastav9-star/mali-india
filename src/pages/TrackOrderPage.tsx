import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  PackageCheck,
  Search,
  Truck,
} from 'lucide-react';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import { formatINR } from '../utils/format';
import { trackOrderApi, type TrackOrderResponse } from '../utils/api';

const ORDER_STEPS = ['pending', 'confirmed', 'packed', 'dispatched', 'delivered'] as const;

const COPY: Record<
  Language,
  {
    badge: string;
    title: string;
    subtitle: string;
    refLabel: string;
    refPh: string;
    phoneLabel: string;
    phonePh: string;
    trackBtn: string;
    errEmpty: string;
    statusLabels: Record<string, string>;
    itemsTitle: string;
    noteLabel: string;
    updatedLabel: string;
    cancelledMsg: string;
  }
> = {
  en: {
    badge: 'Live Order Status',
    title: 'Track Your Mali India Order',
    subtitle: 'Enter your Order ID (from checkout confirmation) and registered 10-digit mobile number.',
    refLabel: 'Order Reference ID',
    refPh: 'e.g. MI-ORD-7A2B9C',
    phoneLabel: '10-Digit Mobile / WhatsApp',
    phonePh: '10-digit mobile number',
    trackBtn: 'Check Live Status',
    errEmpty: 'Please enter both your Order ID and 10-digit mobile number.',
    statusLabels: {
      pending: 'Order Logged',
      confirmed: 'Payment / Order Confirmed',
      packed: 'Packed Safely',
      dispatched: 'Out / Shipped',
      delivered: 'Delivered',
      cancelled: 'Cancelled',
    },
    itemsTitle: 'Items in Order',
    noteLabel: 'Dispatch / Courier Note',
    updatedLabel: 'Last updated',
    cancelledMsg: 'This order was cancelled. Contact +91 7610232411 for assistance.',
  },
  hi: {
    badge: 'लाइव ऑर्डर स्थिति',
    title: 'अपना माली इंडिया ऑर्डर ट्रैक करें',
    subtitle: 'चेकआउट पर मिला ऑर्डर ID और अपना 10-अंकीय मोबाइल नंबर दर्ज करें।',
    refLabel: 'ऑर्डर रेफरेंस ID',
    refPh: 'जैसे MI-ORD-7A2B9C',
    phoneLabel: '10-अंकीय मोबाइल / व्हाट्सएप',
    phonePh: '10 अंकों का मोबाइल नंबर',
    trackBtn: 'ऑर्डर स्थिति देखें',
    errEmpty: 'कृपया ऑर्डर ID और 10-अंकीय मोबाइल नंबर दोनों भरें।',
    statusLabels: {
      pending: 'ऑर्डर प्राप्त',
      confirmed: 'ऑर्डर कन्फर्म',
      packed: 'पैक हो गया',
      dispatched: 'डिलीवरी हेतु रवाना',
      delivered: 'डिलीवर हो गया',
      cancelled: 'रद्द',
    },
    itemsTitle: 'ऑर्डर किए गए आइटम',
    noteLabel: 'कूरियर / डिस्पैच नोट',
    updatedLabel: 'अंतिम अपडेट',
    cancelledMsg: 'यह ऑर्डर रद्द किया गया है। सहायता के लिए +91 7610232411 पर संपर्क करें।',
  },
  hinglish: {
    badge: 'Live Order Status',
    title: 'Apna Mali India Order Track Karein',
    subtitle: 'Checkout ke baad mila Order ID aur apna 10-digit mobile number daalein.',
    refLabel: 'Order ID',
    refPh: 'jaise MI-ORD-7A2B9C',
    phoneLabel: '10-Digit Mobile / WhatsApp',
    phonePh: '10-digit mobile no.',
    trackBtn: 'Status Check Karein',
    errEmpty: 'Kripya Order ID aur 10-digit mobile number dono bharein.',
    statusLabels: {
      pending: 'Order Logged',
      confirmed: 'Confirmed',
      packed: 'Safely Packed',
      dispatched: 'Shipped / Out',
      delivered: 'Delivered',
      cancelled: 'Cancelled',
    },
    itemsTitle: 'Order Ki Cheezein',
    noteLabel: 'Courier / Dispatch Update',
    updatedLabel: 'Last update',
    cancelledMsg: 'Yeh order cancel ho gaya hai. Help ke liye +91 7610232411 par message karein.',
  },
};

function readInitialParamsFromLocation(): { ref: string; phone: string } {
  if (typeof window === 'undefined') return { ref: '', phone: '' };
  let query = window.location.search;
  if (!query && window.location.hash.includes('?')) {
    query = window.location.hash.slice(window.location.hash.indexOf('?'));
  }
  if (!query) return { ref: '', phone: '' };
  const params = new URLSearchParams(query);
  return {
    ref: params.get('ref')?.trim().toUpperCase() || '',
    phone: params.get('phone')?.replace(/\D/g, '').slice(-10) || '',
  };
}

export const TrackOrderPage: React.FC = () => {
  const { lang } = useLanguage();
  const c = COPY[lang];

  const [refId, setRefId] = useState(() => readInitialParamsFromLocation().ref);
  const [phone, setPhone] = useState(() => readInitialParamsFromLocation().phone);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [order, setOrder] = useState<TrackOrderResponse['order'] | null>(null);

  const performTrackLookup = useCallback(
    async (refVal: string, phoneVal: string) => {
      const cleanRef = refVal.trim().toUpperCase();
      const cleanPhone = phoneVal.replace(/\D/g, '');
      if (!cleanRef || cleanPhone.length < 10) {
        setErrorMsg(c.errEmpty);
        return;
      }

      setLoading(true);
      setErrorMsg(null);
      setOrder(null);

      const res = await trackOrderApi(cleanRef, cleanPhone.slice(-10));
      setLoading(false);

      if (res.ok && res.data) {
        setOrder(res.data.order);
        return;
      }

      setErrorMsg(res.error || 'Unable to locate order right now.');
    },
    [c.errEmpty]
  );

  useEffect(() => {
    const syncFromLocation = () => {
      const next = readInitialParamsFromLocation();
      if (next.ref) setRefId(next.ref);
      if (next.phone) setPhone(next.phone);
      if (next.ref && next.phone.length === 10) {
        void performTrackLookup(next.ref, next.phone);
      }
    };

    syncFromLocation();
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, [performTrackLookup]);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    await performTrackLookup(refId, phone);
  };

  const currentStepIndex = order
    ? ORDER_STEPS.indexOf(order.status as (typeof ORDER_STEPS)[number])
    : -1;

  return (
    <div className="py-8 sm:py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="courtyard-card rounded-3xl p-6 sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#0C472D]">
            <Truck className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
            <span>{c.badge}</span>
          </div>

          <h1 className="mt-3 font-serif text-3xl font-medium text-[#0C472D]">{c.title}</h1>
          <p className="mt-1.5 text-xs sm:text-sm text-[#4A5951]">{c.subtitle}</p>

          <form onSubmit={handleTrack} className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div>
              <label htmlFor="track-ref" className="block text-xs font-medium text-[#1C2621]">
                {c.refLabel}
              </label>
              <input
                id="track-ref"
                type="text"
                value={refId}
                onChange={(e) => setRefId(e.target.value.toUpperCase())}
                placeholder={c.refPh}
                className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="track-phone" className="block text-xs font-medium text-[#1C2621]">
                {c.phoneLabel}
              </label>
              <input
                id="track-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={c.phonePh}
                className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0C472D] px-5 py-2.5 text-sm font-semibold text-[#F7F5EE] hover:bg-[#083521] disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin text-[#DF9D26]" />
                ) : (
                  <Search className="h-4 w-4 text-[#DF9D26]" />
                )}
                <span>{c.trackBtn}</span>
              </button>
            </div>
          </form>

          {errorMsg && (
            <div className="mt-5 flex items-start gap-2 rounded-xl border border-[#8E1B24]/30 bg-[#8E1B24]/10 px-4 py-3 text-xs font-medium text-[#8E1B24]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {order && (
            <div className="mt-7 space-y-5 border-t border-[#DCD6C8] pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs text-[#4A5951]">
                    {order.customerName} • {order.city} — {order.pincode}
                  </p>
                  <p className="font-serif text-2xl font-semibold text-[#0C472D]">
                    {order.orderId}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0C472D] px-3.5 py-1 text-xs font-semibold text-[#F7F5EE]">
                  <PackageCheck className="h-3.5 w-3.5 text-[#DF9D26]" />
                  <span>{c.statusLabels[order.status] ?? order.status}</span>
                </span>
              </div>

              {order.status === 'cancelled' ? (
                <div className="rounded-xl border border-[#8E1B24]/30 bg-[#8E1B24]/10 px-4 py-3 text-xs font-medium text-[#8E1B24]">
                  {c.cancelledMsg}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {ORDER_STEPS.map((st, idx) => {
                    const done = idx <= currentStepIndex;
                    return (
                      <div
                        key={st}
                        className={`rounded-xl border px-3 py-2 text-center text-[11px] font-semibold ${
                          done
                            ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                            : 'border-[#DCD6C8] bg-[#FFFDF8] text-[#4A5951]'
                        }`}
                      >
                        <CheckCircle2
                          className={`mx-auto mb-1 h-4 w-4 ${
                            done ? 'text-[#DF9D26]' : 'text-[#DCD6C8]'
                          }`}
                        />
                        <span>{c.statusLabels[st] ?? st}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {order.trackingNote && (
                <div className="rounded-2xl border border-[#DF9D26]/50 bg-[#FFFDF8] p-4 text-xs">
                  <p className="font-semibold text-[#0C472D]">{c.noteLabel}</p>
                  <p className="mt-1 text-[#1C2621]">{order.trackingNote}</p>
                </div>
              )}

              <div className="rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] p-4 text-xs">
                <p className="font-semibold text-[#0C472D]">{c.itemsTitle}</p>
                <ul className="mt-2 space-y-1.5 text-[#4A5951]">
                  {order.items.map((item) => (
                    <li key={item.productId} className="flex justify-between">
                      <span>
                        {item.shortName} × {item.quantity}
                      </span>
                      <span className="font-medium text-[#1C2621]">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex justify-between border-t border-[#DCD6C8] pt-2.5 font-semibold text-[#0C472D]">
                  <span>Total ({order.paymentMode})</span>
                  <span>{formatINR(order.total)}</span>
                </div>
              </div>

              <p className="text-[11px] text-[#4A5951]">
                {c.updatedLabel}: {new Date(order.updatedAt).toLocaleString('en-IN')}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
