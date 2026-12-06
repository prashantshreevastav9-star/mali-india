import React, { useEffect, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, MapPin, Search, Sparkles, Truck } from 'lucide-react';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import { formatINR } from '../utils/format';
import { lookupIndianPincode } from '../utils/pincode';
import {
  calculateShippingQuote,
  FREE_SHIPPING_THRESHOLD,
  POPULAR_DELIVERY_CITIES,
  type ShippingCartEntry,
  type ShippingLocationInput,
} from '../utils/shipping';
import {
  readSavedShippingLocation,
  saveShippingLocation,
  subscribeShippingLocation,
} from '../utils/shippingPrefs';

interface DeliveryRateCheckerProps {
  items: ShippingCartEntry[];
  subtotal?: number;
  compact?: boolean;
  onLocationResolved?: (loc: ShippingLocationInput) => void;
}

const CHECKER_COPY: Record<
  Language,
  {
    title: string;
    compactTitle: string;
    subtitle: string;
    placeholder: string;
    btn: string;
    quickCitiesLabel: string;
    checkingPin: string;
    invalidPin: string;
    defaultHint: string;
    indoreOnlyNote: string;
    chargeLabel: string;
    freeBadge: string;
    wasWord: string;
    freeReason: (baseFee: number, place: string) => string;
    paidReason: (baseFee: number, remaining: number, place: string) => string;
  }
> = {
  en: {
    title: 'Check Delivery Charge for Your City or Pincode',
    compactTitle: 'Check City / Pincode Delivery Charge',
    subtitle: `Rates depend on your state, city & parcel weight — FREE All-India on orders ₹${FREE_SHIPPING_THRESHOLD}+`,
    placeholder: 'Type City or 6-digit Pincode (e.g. Bhopal, Mumbai, 452010)',
    btn: 'Check',
    quickCitiesLabel: 'Quick Cities:',
    checkingPin: 'Checking pincode via India Post...',
    invalidPin: 'Pincode not found in India Post — please double-check all 6 digits.',
    defaultHint: `Enter your city or pincode to see exact courier rates starting ₹39 (FREE All-India at ₹${FREE_SHIPPING_THRESHOLD}+).`,
    indoreOnlyNote:
      'Note: Glass bowls & heavy 8" pots deliver only in Indore (452xxx). Hardy Coco-Plugs, Khaad & Coco Peat ship anywhere across India at this rate.',
    chargeLabel: 'Estimated Delivery',
    freeBadge: 'FREE All-India',
    wasWord: 'Was',
    freeReason: (baseFee, place) =>
      `Delivery charge for ${place} was ${formatINR(baseFee)} — FREE on your ₹${FREE_SHIPPING_THRESHOLD}+ order!`,
    paidReason: (baseFee, remaining, place) =>
      `Delivery fee for ${place}: ${formatINR(baseFee)}. Add ${formatINR(remaining)} more to unlock All-India FREE delivery (₹${FREE_SHIPPING_THRESHOLD}+).`,
  },
  hi: {
    title: 'अपने शहर या पिनकोड से डिलीवरी चार्ज जांचें',
    compactTitle: 'शहर / पिनकोड डिलीवरी शुल्क देखें',
    subtitle: `डिलीवरी शुल्क राज्य, शहर व वजन के अनुसार होता है — ₹${FREE_SHIPPING_THRESHOLD}+ पर पूरे भारत में मुफ़्त`,
    placeholder: 'शहर का नाम या 6-अंकीय पिनकोड लिखें (जैसे भोपाल, मुंबई, 452010)',
    btn: 'जांचें',
    quickCitiesLabel: 'प्रमुख शहर:',
    checkingPin: 'इंडिया पोस्ट से पिनकोड की जांच हो रही है...',
    invalidPin: 'पिनकोड इंडिया पोस्ट रिकॉर्ड में नहीं मिला — कृपया सही 6 अंक जांचें।',
    defaultHint: `शहर या पिनकोड डालकर सही डिलीवरी शुल्क देखें (₹39 से शुरू • ₹${FREE_SHIPPING_THRESHOLD}+ पर मुफ़्त)।`,
    indoreOnlyNote:
      'नोट: कांच बाउल व बड़े 8" गमले केवल इंदौर (452xxx) में जाते हैं। कोको-प्लग पौधे, खाद व कोकोपीट इस शुल्क पर पूरे भारत में डिलीवर होते हैं।',
    chargeLabel: 'डिलीवरी शुल्क',
    freeBadge: 'मुफ़्त (All India)',
    wasWord: 'मूल शुल्क',
    freeReason: (baseFee, place) =>
      `${place} के लिए डिलीवरी चार्ज ${formatINR(baseFee)} था — लेकिन ₹${FREE_SHIPPING_THRESHOLD}+ ऑर्डर करने पर यह मुफ़्त हो गया!`,
    paidReason: (baseFee, remaining, place) =>
      `${place} का डिलीवरी शुल्क ${formatINR(baseFee)} है। ${formatINR(remaining)} और जोड़कर ₹${FREE_SHIPPING_THRESHOLD}+ पर मुफ़्त डिलीवरी पाएं।`,
  },
  hinglish: {
    title: 'Apne City Ya Pincode Se Delivery Charge Check Karein',
    compactTitle: 'City / Pincode Delivery Charge Check Karein',
    subtitle: `Har State, City aur weight ke hisab se alag rate hota hai — ₹${FREE_SHIPPING_THRESHOLD}+ par All-India FREE`,
    placeholder: 'City ka naam ya 6-digit Pincode daalein (jaise Bhopal, Mumbai, 452010)',
    btn: 'Check Karein',
    quickCitiesLabel: 'Quick Cities:',
    checkingPin: 'India Post se pincode verify ho raha hai...',
    invalidPin: 'Yeh 6-digit pincode India Post me nahi mila — kripya sahi pincode daalein.',
    defaultHint: `Apni City ya Pincode daalkar exact delivery charge dekhein (₹39 se start • ₹${FREE_SHIPPING_THRESHOLD}+ par All-India FREE).`,
    indoreOnlyNote:
      'Note: Glass Bowl aur 8" bade gamle sirf Indore (452xxx) me deliver hote hain. Coco-Plug plants, Khaad & Coco Peat pure India me is charge par jaate hain.',
    chargeLabel: 'Delivery Charge',
    freeBadge: 'FREE All-India',
    wasWord: 'Pehle',
    freeReason: (baseFee, place) =>
      `${place} ke liye delivery charge ${formatINR(baseFee)} tha — par aapke ₹${FREE_SHIPPING_THRESHOLD}+ order par bilkul FREE ho gaya!`,
    paidReason: (baseFee, remaining, place) =>
      `${place} ke hisab se delivery charge ${formatINR(baseFee)} hai. Sirf ${formatINR(remaining)} aur add karein to yeh delivery ₹${FREE_SHIPPING_THRESHOLD}+ par FREE ho jaayegi!`,
  },
};

export const DeliveryRateChecker: React.FC<DeliveryRateCheckerProps> = ({
  items,
  subtotal,
  compact = false,
  onLocationResolved,
}) => {
  const { lang } = useLanguage();
  const c = CHECKER_COPY[lang];

  const [savedLoc, setSavedLoc] = useState<ShippingLocationInput>(() => readSavedShippingLocation());
  const [query, setQuery] = useState(() => {
    const init = readSavedShippingLocation();
    return init.pincode || init.city || '';
  });
  const [loading, setLoading] = useState(false);
  const [pinError, setPinError] = useState<string | null>(null);

  useEffect(() => {
    return subscribeShippingLocation((next) => {
      setSavedLoc(next);
      if (next.pincode || next.city) {
        setQuery(next.pincode || next.city || '');
      }
    });
  }, []);

  const quote = useMemo(
    () =>
      calculateShippingQuote({
        items,
        subtotal,
        location: savedLoc,
        lang,
      }),
    [items, subtotal, savedLoc, lang]
  );

  const applyLocation = (next: ShippingLocationInput) => {
    setPinError(null);
    setSavedLoc(next);
    saveShippingLocation(next);
    onLocationResolved?.(next);
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const raw = query.trim();
    if (!raw) return;

    const digitsOnly = raw.replace(/\s+/g, '');
    if (/^\d{6}$/.test(digitsOnly)) {
      setLoading(true);
      setPinError(null);
      const hasIndoreOnly = items.some((entry) => entry.product.indoreOnly);
      const res = await lookupIndianPincode(digitsOnly, hasIndoreOnly, lang);
      setLoading(false);
      if (!res.valid) {
        setPinError(c.invalidPin);
        return;
      }
      applyLocation({
        pincode: digitsOnly,
        city: res.city ?? '',
        stateName: res.state ?? '',
      });
      return;
    }

    // Free-text City or State name
    applyLocation({
      city: raw,
      stateName: '',
      pincode: '',
    });
  };

  const handleQuickCity = (preset: (typeof POPULAR_DELIVERY_CITIES)[number]) => {
    setQuery(preset.city);
    applyLocation({
      city: preset.city,
      stateName: preset.state,
      pincode: preset.pincode,
    });
  };

  const placeDisplay =
    quote.detectedPlace ||
    (lang === 'hi' ? 'आपका शहर' : lang === 'hinglish' ? 'Aapke City' : 'your city');

  return (
    <div
      className={`rounded-2xl border border-[#DCD6C8] bg-[#F7F5EE] ${
        compact ? 'p-3' : 'p-4 sm:p-5 courtyard-card'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2">
          <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#0C472D]" strokeWidth={1.7} />
          <div>
            <p className={`${compact ? 'text-xs' : 'text-sm'} font-semibold text-[#0C472D]`}>
              {compact ? c.compactTitle : c.title}
            </p>
            {!compact && <p className="mt-0.5 text-xs text-[#4A5951]">{c.subtitle}</p>}
          </div>
        </div>
        {quote.locationKnown && (
          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
              quote.qualifiesFree
                ? 'bg-[#0C472D] text-[#F7F5EE]'
                : 'bg-[#DF9D26]/20 text-[#1C2621]'
            }`}
          >
            {quote.qualifiesFree ? c.freeBadge : formatINR(quote.finalShippingFee)}
          </span>
        )}
      </div>

      {/* Input Row */}
      <form onSubmit={handleSubmit} className="mt-2.5 flex items-center gap-1.5">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#4A5951]"
            strokeWidth={1.6}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              const val = e.target.value;
              setQuery(val);
              setPinError(null);
              // Auto-update preview when user types a non-numeric city name (>= 3 chars)
              const trimmed = val.trim();
              if (trimmed.length >= 3 && !/^\d+$/.test(trimmed)) {
                setSavedLoc({ city: trimmed, stateName: '', pincode: '' });
              }
            }}
            onBlur={() => {
              const trimmed = query.trim();
              if (trimmed.length >= 3 && !/^\d+$/.test(trimmed)) {
                saveShippingLocation({ city: trimmed, stateName: '', pincode: '' });
              }
            }}
            placeholder={c.placeholder}
            className={`w-full rounded-xl border border-[#DCD6C8] bg-white pl-8 pr-3 ${
              compact ? 'py-1.5 text-xs' : 'py-2 text-xs sm:text-sm'
            } text-[#1C2621] placeholder:text-[#4A5951]/70 focus:border-[#0C472D] focus:outline-none`}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className={`shrink-0 rounded-xl bg-[#0C472D] font-semibold text-[#F7F5EE] hover:bg-[#083521] disabled:opacity-60 ${
            compact ? 'px-3 py-1.5 text-[11px]' : 'px-4 py-2 text-xs'
          }`}
        >
          {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : c.btn}
        </button>
      </form>

      {/* Quick City Pills */}
      <div className="mt-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        <span className="shrink-0 text-[10px] font-semibold text-[#4A5951]">
          {c.quickCitiesLabel}
        </span>
        {POPULAR_DELIVERY_CITIES.map((preset) => {
          const isSelected =
            savedLoc.city?.toLowerCase() === preset.city.toLowerCase() ||
            savedLoc.pincode === preset.pincode;
          return (
            <button
              key={preset.city}
              type="button"
              onClick={() => handleQuickCity(preset)}
              className={`shrink-0 rounded-full border px-2 py-0.5 text-[10.5px] font-medium transition-colors ${
                isSelected
                  ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                  : 'border-[#DCD6C8] bg-[#EDEAE0]/50 text-[#1C2621] hover:border-[#0C472D]'
              }`}
            >
              {preset.city}
            </button>
          );
        })}
      </div>

      {/* Status / Quote Output */}
      {loading && (
        <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[#4A5951]">
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#0C472D]" />
          {c.checkingPin}
        </p>
      )}

      {pinError && (
        <p className="mt-2 flex items-start gap-1.5 text-[11px] font-medium text-[#8E1B24]">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{pinError}</span>
        </p>
      )}

      {!loading && !pinError && (
        <div
          className={`mt-2.5 rounded-xl border px-3 py-2 text-[11.5px] leading-relaxed ${
            quote.locationKnown
              ? quote.qualifiesFree
                ? 'border-[#0C472D]/30 bg-[#0C472D]/8 text-[#0C472D]'
                : 'border-[#DCD6C8] bg-[#EDEAE0]/50 text-[#1C2621]'
              : 'border-dashed border-[#DCD6C8] bg-[#EDEAE0]/30 text-[#4A5951]'
          }`}
        >
          {quote.locationKnown ? (
            <div className="space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0C472D]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                  {placeDisplay} • {quote.etaLabel}
                </span>
                <span className="text-[11px] font-bold">
                  {quote.qualifiesFree ? (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="line-through text-[#4A5951] font-normal">
                        {formatINR(quote.baseShippingFee)}
                      </span>
                      <span className="rounded bg-[#0C472D] px-1.5 py-0.5 text-[10px] text-[#F7F5EE]">
                        FREE
                      </span>
                    </span>
                  ) : (
                    <span className="text-[#0C472D]">
                      {c.chargeLabel}: {formatINR(quote.finalShippingFee)}
                    </span>
                  )}
                </span>
              </div>

              <p className={quote.qualifiesFree ? 'font-medium text-[#0C472D]' : 'text-[#4A5951]'}>
                {quote.qualifiesFree ? (
                  <span className="inline-flex items-start gap-1">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0C472D]" />
                    <span>{c.freeReason(quote.baseShippingFee, placeDisplay)}</span>
                  </span>
                ) : (
                  <span className="inline-flex items-start gap-1">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DF9D26]" />
                    <span>
                      {c.paidReason(quote.baseShippingFee, quote.amountForFree, placeDisplay)}
                    </span>
                  </span>
                )}
              </p>

              {quote.indoreBlocked && (
                <p className="mt-1 flex items-start gap-1 text-[11px] font-medium text-[#8E1B24]">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{c.indoreOnlyNote}</span>
                </p>
              )}
            </div>
          ) : (
            <p>{c.defaultHint}</p>
          )}
        </div>
      )}
    </div>
  );
};
