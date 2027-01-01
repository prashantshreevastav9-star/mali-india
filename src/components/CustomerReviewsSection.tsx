import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Heart,
  HeartHandshake,
  Home,
  LayoutGrid,
  Layers,
  Loader2,
  MessageSquarePlus,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  Truck,
  Video,
} from 'lucide-react';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/ui';
import type { AppRoute } from '../types';
import {
  fetchPublicReviewsApi,
  prefetchFormToken,
  submitReviewApi,
  type PublicReview,
} from '../utils/api';
import { isValidIndianMobile, isValidPersonName } from '../utils/validation';
import { DpdpConsentCheckbox, DPDP_CONSENT_ERROR } from './DpdpConsentCheckbox';

interface CustomerReviewsSectionProps {
  onNavigate: (route: AppRoute) => void;
}

const TRUST_PILLARS: Record<
  Language,
  Array<{ title: string; desc: string; icon: 'sprout' | 'truck' | 'video' | 'shield' }>
> = {
  en: [
    {
      title: 'Zero-Filler Organic Khaad',
      desc: 'Pure sieved vermicompost, cold-pressed neem khali & natural potash—zero urea, DAP, or sludge.',
      icon: 'sprout',
    },
    {
      title: 'Indore Same-Day & Pan-India Care',
      desc: 'Hand delivery in 452xxx Indore and ventilated coco-plug eco-packs across India in 3–5 days.',
      icon: 'truck',
    },
    {
      title: '₹99 Live Plant Diagnosis',
      desc: '15-minute 1-on-1 WhatsApp/Meet checkup diagnosing pests, watering & soil right at home.',
      icon: 'video',
    },
    {
      title: 'Safe Coco-Plug & Kraft Pack',
      desc: 'Breathable plant packing & leak-safe pouches. Strictly no return/exchange on dispatched orders.',
      icon: 'shield',
    },
  ],
  hi: [
    {
      title: 'शुद्ध जैविक खाद व दवाएं',
      desc: 'बिना यूरिया या केमिकल वाला छना वर्मीकम्पोस्ट और कोल्ड-प्रेस्ड नीम तेल—परिवार व बच्चों के लिए सुरक्षित।',
      icon: 'sprout',
    },
    {
      title: 'इंदौर व पैन-इंडिया सुरक्षित डिलीवरी',
      desc: 'इंदौर (452xxx) में उसी दिन डिलीवरी और पूरे भारत में हवादार कोको-प्लग पैक 3–5 दिनों में।',
      icon: 'truck',
    },
    {
      title: '₹99 लाइव वीडियो जांच',
      desc: '15 मिनट की लाइव कॉल में मिट्टी, धूप और कीड़ों की सही पहचान व आसान घरेलू समाधान।',
      icon: 'video',
    },
    {
      title: 'सुरक्षित कोको-प्लग व क्राफ्ट पैकिंग',
      desc: 'हवादार पौधा पैकिंग व लीक-प्रूफ पाउच। ऑर्डर पर नो-रिटर्न व नो-एक्सचेंज नीति लागू (अंतिम बिक्री)।',
      icon: 'shield',
    },
  ],
  hinglish: [
    {
      title: 'Zero-Filler Asli Khaad',
      desc: 'Shuddh chhana hua vermicompost, cold-pressed neem khali — bina kisi urea ya chemical ke.',
      icon: 'sprout',
    },
    {
      title: 'Indore Same-Day & Pan-India Pack',
      desc: 'Indore (452xxx) me hand delivery aur poore India me safe ventilated coco-plug packing.',
      icon: 'truck',
    },
    {
      title: '₹99 Live Video Checkup',
      desc: '15 min ki video call me live paudhe dekhkar soil, watering aur keedon ka pakka ilaj.',
      icon: 'video',
    },
    {
      title: 'Safe Coco-Plug & Kraft Pack',
      desc: 'Breathable plant packing + leak-safe kraft box. Orders final (No Return/Exchange policy).',
      icon: 'shield',
    },
  ],
};

const REVIEWS_COPY: Record<
  Language,
  {
    subtitleNoFake: string;
    writeBtn: string;
    closeBtn: string;
    googleCta: string;
    googleBadge: string;
    verifiedBadge: string;
    emptyNotice: string;
    formTitle: string;
    namePh: string;
    cityPh: string;
    servicePh: string;
    refPh: string;
    phonePh: string;
    quotePh: string;
    submitBtn: string;
    errBasic: string;
    errPhone: string;
    serviceOptions: string[];
  }
> = {
  en: {
    subtitleNoFake:
      'No stock testimonials—only genuine verified customer experiences and Google reviews.',
    writeBtn: 'Write a Review',
    closeBtn: 'Close Form',
    googleCta: 'Review on Google',
    googleBadge: 'Google Review',
    verifiedBadge: 'Verified Customer',
    emptyNotice:
      'Verified customer & Google reviews appear here automatically once published. Ordered plants or tried our ₹99 checkup?',
    formTitle: 'Share Your Experience with Mali India',
    namePh: 'Your Full Name *',
    cityPh: 'Your City (e.g. Indore, Pune) *',
    servicePh: 'Service / Product Used',
    refPh: 'Optional Order / Call ID (e.g. MI-ORD-...)',
    phonePh: 'Optional Mobile No. (kept private)',
    quotePh: 'Share how your plants, compost, or ₹99 consultation helped *',
    submitBtn: 'Submit Review for Verification',
    errBasic: 'Please enter your name, city, and at least 10 characters of feedback.',
    errPhone: 'Please enter a valid 10-digit Indian mobile number or leave mobile blank.',
    serviceOptions: [
      'Pan-India Plant Order',
      'Pure Vermicompost & Organic Khaad',
      '₹99 Live Video Checkup',
      'Indore 15-Day Home Gardener',
      'Rose / Neem Oil & Garden Care',
    ],
  },
  hi: {
    subtitleNoFake: 'केवल असली सत्यापित ग्राहक अनुभव और Google समीक्षाएं—कोई बनावटी रिव्यू नहीं।',
    writeBtn: 'अपना अनुभव लिखें',
    closeBtn: 'फॉर्म बंद करें',
    googleCta: 'Google पर रिव्यू दें',
    googleBadge: 'Google रिव्यू',
    verifiedBadge: 'सत्यापित ग्राहक',
    emptyNotice:
      'ग्राहकों व Google के असली रिव्यू स्वीकृति के बाद यहाँ अपने-आप दिखते हैं। क्या आपने हमारा पौधा या ₹99 जांच सेवा ली है?',
    formTitle: 'माली इंडिया के साथ अपना अनुभव साझा करें',
    namePh: 'आपका पूरा नाम *',
    cityPh: 'आपका शहर (जैसे इंदौर, पुणे) *',
    servicePh: 'उपयोग की गई सेवा / उत्पाद',
    refPh: 'ऑर्डर / कॉल ID (वैकल्पिक)',
    phonePh: 'मोबाइल नंबर (वैकल्पिक, गुप्त रहेगा)',
    quotePh: 'पौधों, जैविक खाद या ₹99 सलाह से आपको कैसा अनुभव मिला *',
    submitBtn: 'सत्यापन हेतु रिव्यू भेजें',
    errBasic: 'कृपया अपना नाम, शहर और कम से कम 10 अक्षरों का अनुभव लिखें।',
    errPhone: 'कृपया सही 10-अंकीय भारतीय मोबाइल नंबर डालें या नंबर खाली छोड़ दें।',
    serviceOptions: [
      'पौधा ऑर्डर (Pan-India)',
      'शुद्ध वर्मीकम्पोस्ट व जैविक खाद',
      '₹99 लाइव वीडियो जांच',
      'इंदौर 15-दिवसीय होम माली सेवा',
      'नीम तेल व सरसों खली',
    ],
  },
  hinglish: {
    subtitleNoFake:
      'Koi fake reviews nahi — yaha sirf asli verified customers aur Google reviews hi dikhte hain.',
    writeBtn: 'Apna Review Likhein',
    closeBtn: 'Band Karein',
    googleCta: 'Google Par Review Dein',
    googleBadge: 'Google Review',
    verifiedBadge: 'Verified Customer',
    emptyNotice:
      'Verified customers aur Google reviews verify hone ke baad yaha live dikhte hain. Kya aapne plants ya ₹99 video checkup liya hai?',
    formTitle: 'Mali India Ke Saath Apna Anubhav Batayein',
    namePh: 'Aapka Poora Naam *',
    cityPh: 'Aapka City (jaise Indore, Pune) *',
    servicePh: 'Service / Product',
    refPh: 'Order / Call Ref ID (Optional)',
    phonePh: 'Mobile No. (Optional, private rahega)',
    quotePh: 'Paudhe, asli khaad ya ₹99 checkup ka experience kaisa raha *',
    submitBtn: 'Review Submit Karein',
    errBasic: 'Kripya apna naam, city aur kam se kam 10 akshar ka honest review likhein.',
    errPhone: 'Kripya sahi 10-digit Indian mobile number daalein ya phone blank chhod dein.',
    serviceOptions: [
      'Live Plant Order',
      'Pure Vermicompost & Organic Khaad',
      '₹99 Live Video Checkup',
      'Indore 15-Day Home Mali Care',
      'Neem Oil & Sarso Khali',
    ],
  },
};

function renderPillarIcon(type: 'sprout' | 'truck' | 'video' | 'shield') {
  const cls = 'h-4 w-4 text-[#0C472D]';
  switch (type) {
    case 'sprout':
      return <Sprout className={cls} strokeWidth={1.6} />;
    case 'truck':
      return <Truck className={cls} strokeWidth={1.6} />;
    case 'video':
      return <Video className={cls} strokeWidth={1.6} />;
    case 'shield':
      return <ShieldCheck className={cls} strokeWidth={1.6} />;
  }
}

const GoogleBadgeIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.27 14.29A7.12 7.12 0 0 1 4.9 12c0-.79.14-1.56.37-2.29V6.62H1.29A11.97 11.97 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z"
    />
  </svg>
);

function formatReviewDate(isoDate: string): string {
  const ts = Date.parse(isoDate);
  if (!Number.isFinite(ts)) return '';
  return new Date(ts).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

const ReviewAuthorAvatar: React.FC<{ name: string; photoUrl?: string }> = ({ name, photoUrl }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const initial = (name.trim()[0] || 'G').toUpperCase();

  if (photoUrl && !imgFailed) {
    return (
      <img
        src={photoUrl}
        alt={name}
        width={36}
        height={36}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-9 w-9 shrink-0 rounded-full border border-[#DCD6C8] object-cover"
      />
    );
  }

  return (
    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0C472D] font-serif text-sm font-semibold text-[#F7F5EE]">
      {initial}
    </span>
  );
};

const ReviewCard: React.FC<{
  item: PublicReview;
  googleBadge: string;
  verifiedBadge: string;
  lang: Language;
}> = ({ item, googleBadge, verifiedBadge, lang }) => {
  const [expanded, setExpanded] = useState(false);
  const isLong = item.quote.length > 200;
  const shownQuote = !isLong || expanded ? item.quote : `${item.quote.slice(0, 200).trimEnd()}...`;
  const dateLabel = item.relativeTime || formatReviewDate(item.createdAt);

  return (
    <blockquote className="courtyard-card flex flex-col justify-between rounded-2xl p-4 sm:p-5">
      <div>
        {/* Reviewer Profile Row + Google / Verified Pill */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <ReviewAuthorAvatar name={item.authorName} photoUrl={item.authorPhotoUrl} />
            <div className="min-w-0">
              {item.authorProfileUrl ? (
                <a
                  href={item.authorProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate font-serif text-sm font-semibold text-[#0C472D] hover:underline"
                >
                  {item.authorName}
                </a>
              ) : (
                <p className="truncate font-serif text-sm font-semibold text-[#0C472D]">
                  {item.authorName}
                </p>
              )}
              <p className="truncate text-[10.5px] text-[#4A5951]">
                {dateLabel || (item.source === 'google' ? 'Google Maps' : item.city)}
              </p>
            </div>
          </div>

          <span
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#DCD6C8] bg-[#FFFDF8] px-2 py-0.5 text-[10px] font-semibold text-[#0C472D]"
            title={item.source === 'google' ? googleBadge : verifiedBadge}
          >
            {item.source === 'google' ? (
              <>
                <GoogleBadgeIcon className="h-3 w-3" />
                <span>Google</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="h-3 w-3 text-[#0C472D]" />
                <span>{verifiedBadge}</span>
              </>
            )}
          </span>
        </div>

        {/* Exact Star Rating Row */}
        <div className="mt-3 flex items-center gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star
              key={idx}
              className={`h-3.5 w-3.5 ${
                idx < item.rating ? 'fill-[#DF9D26] text-[#DF9D26]' : 'text-[#DCD6C8]'
              }`}
            />
          ))}
        </div>

        {/* Exact Verbatim Review Text (or clean badge for rating-only Google reviews) */}
        {item.ratingOnly || !item.quote.trim() ? (
          <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-[#DF9D26]/40 bg-[#FFFDF8] px-2.5 py-1.5 text-[11.5px] font-medium text-[#0C472D]">
            <span>
              {lang === 'hi'
                ? 'Google Maps पर 5-स्टार सत्यापित रेटिंग'
                : lang === 'hinglish'
                  ? 'Google Maps par 5-star verified rating'
                  : '5-star verified rating on Google Maps'}
            </span>
          </p>
        ) : (
          <>
            <p className="mt-2.5 text-xs leading-relaxed text-[#1C2621]">“{shownQuote}”</p>
            {isLong && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="mt-1 text-[11px] font-semibold text-[#0C472D] underline"
              >
                {expanded ? (lang === 'hi' ? 'कम देखें' : 'Show less') : lang === 'hi' ? 'पूरा पढ़ें' : 'Read full review'}
              </button>
            )}
          </>
        )}

        {item.ownerReply && (
          <div className="mt-3 rounded-r-xl border-l-2 border-[#0C472D]/55 bg-[#F7F5EE]/90 px-3 py-2 text-[11px] leading-relaxed text-[#4A5951]">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[#0C472D]">
              {lang === 'hi' ? 'Mali India का जवाब' : 'Response from Mali India'}
            </p>
            <p className="mt-0.5">{item.ownerReply}</p>
          </div>
        )}
      </div>

      <footer className="mt-3 border-t border-[#DCD6C8] pt-2.5 flex items-center justify-between gap-2 text-[11px] text-[#4A5951]">
        <span className="truncate">
          {item.source === 'google'
            ? lang === 'hi'
              ? 'Google Verified ग्राहक • MALI INDIA'
              : 'Verified Google Maps Review'
            : `${item.city} • ${item.serviceUsed}`}
        </span>
        {item.authorProfileUrl && (
          <a
            href={item.authorProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Read ${item.authorName}'s review on Google Maps`}
            title={`Read ${item.authorName}'s review on Google Maps`}
            className="shrink-0 inline-flex items-center gap-0.5 font-semibold text-[#0C472D] hover:underline"
          >
            <span className="sr-only">Google Maps</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        )}
      </footer>
    </blockquote>
  );
};

const SPOTLIGHT_UI: Record<
  Language,
  {
    bgWordTop: string;
    bgWordBottom: string;
    swipeHint: string;
    spotlightPill: string;
    heartBtn: string;
    heartedBtn: string;
    showGridBtn: string;
    hideGridBtn: string;
    tapToSpotlight: string;
  }
> = {
  en: {
    bgWordTop: '5.0★',
    bgWordBottom: 'TRUSTED',
    swipeHint: 'Swipe card left/right or tap arrows',
    spotlightPill: 'Featured Verified Experience',
    heartBtn: 'Loved this',
    heartedBtn: 'Thanked!',
    showGridBtn: 'View All',
    hideGridBtn: 'Hide All Grid',
    tapToSpotlight: 'Tap any reviewer below to spotlight their card',
  },
  hi: {
    bgWordTop: '5.0★',
    bgWordBottom: 'भरोसा',
    swipeHint: 'कार्ड को बाएं-दाएं स्वाइप करें या तीर दबाएं',
    spotlightPill: 'सत्यापित ग्राहक अनुभव',
    heartBtn: 'बहुत पसंद',
    heartedBtn: 'धन्यवाद!',
    showGridBtn: 'सभी देखें',
    hideGridBtn: 'ग्रिड बंद करें',
    tapToSpotlight: 'किसी भी ग्राहक का नाम चुनें और ऊपर कार्ड देखें',
  },
  hinglish: {
    bgWordTop: '5.0★',
    bgWordBottom: 'BHAROSA',
    swipeHint: 'Card left-right swipe karein ya arrow dabayein',
    spotlightPill: 'Verified Customer Dil Se',
    heartBtn: 'Mast Laga',
    heartedBtn: 'Shukriya!',
    showGridBtn: 'Sabhi Dekhein',
    hideGridBtn: 'Grid Band Karein',
    tapToSpotlight: 'Niche kisi bhi customer par tap karke card dekhein',
  },
};

const deckCardVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 72 : -72,
    opacity: 0,
    scale: 0.94,
    rotate: direction >= 0 ? 2.5 : -2.5,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    rotate: 0,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -78 : 78,
    opacity: 0,
    scale: 0.92,
    rotate: direction >= 0 ? -2.8 : 2.8,
  }),
};

export const CustomerReviewsSection: React.FC<CustomerReviewsSectionProps> = ({
  onNavigate,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].home;
  const copy = REVIEWS_COPY[lang];
  const sCopy = SPOTLIGHT_UI[lang];
  const pillars = TRUST_PILLARS[lang];
  const prefersReducedMotion = useReducedMotion();

  const [reviews, setReviews] = useState<PublicReview[]>([]);
  const [gmbPlaceName, setGmbPlaceName] = useState<string | null>(null);
  const [gmbRating, setGmbRating] = useState<number | null>(null);
  const [gmbCount, setGmbCount] = useState(0);
  const [gmbReviewUrl, setGmbReviewUrl] = useState<string | null>(null);
  const [gmbMapsUri, setGmbMapsUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [showAllGrid, setShowAllGrid] = useState(false);
  const [celebratedIds, setCelebratedIds] = useState<Record<string, boolean>>({});
  const [deckPaused, setDeckPaused] = useState(false);

  const [formOpen, setFormOpen] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [city, setCity] = useState('');
  const [serviceUsed, setServiceUsed] = useState(copy.serviceOptions[0]);
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [orderRef, setOrderRef] = useState('');
  const [phone, setPhone] = useState('');
  const [dpdpConsent, setDpdpConsent] = useState(false);
  const [botTrap, setBotTrap] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState<string | null>(null);
  const [submitErr, setSubmitErr] = useState<string | null>(null);

  useEffect(() => {
    setServiceUsed(copy.serviceOptions[0]);
  }, [lang]);

  useEffect(() => {
    if (formOpen) void prefetchFormToken();
  }, [formOpen]);

  const loadReviews = useCallback(() => {
    fetchPublicReviewsApi()
      .then((res) => {
        if (res.ok && res.data) {
          setReviews(res.data.reviews);
          setGmbPlaceName(res.data.gmb.placeName);
          setGmbRating(res.data.gmb.rating);
          setGmbCount(res.data.gmb.totalRatings);
          setGmbReviewUrl(res.data.gmb.reviewUrl);
          setGmbMapsUri(res.data.gmb.mapsUri ?? null);
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    loadReviews();
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        loadReviews();
      }
    };
    window.addEventListener('mali-reviews-updated', loadReviews);
    window.addEventListener('focus', loadReviews);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.removeEventListener('mali-reviews-updated', loadReviews);
      window.removeEventListener('focus', loadReviews);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [loadReviews]);

  // Keep activeIdx safe if review list updates
  useEffect(() => {
    if (reviews.length > 0 && activeIdx >= reviews.length) {
      setActiveIdx(0);
    }
  }, [reviews.length, activeIdx]);

  // Gentle auto-advance on spotlight deck unless paused or user reduced-motion prefers static
  useEffect(() => {
    if (reviews.length <= 1 || deckPaused || showAllGrid || formOpen || prefersReducedMotion) {
      return;
    }
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIdx((prev) => (prev + 1) % reviews.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [reviews.length, deckPaused, showAllGrid, formOpen, prefersReducedMotion]);

  const stepReview = (delta: number) => {
    if (reviews.length === 0) return;
    setDirection(delta >= 0 ? 1 : -1);
    setActiveIdx((prev) => (prev + delta + reviews.length) % reviews.length);
  };

  const jumpToReview = (targetIdx: number) => {
    if (targetIdx === activeIdx || reviews.length === 0) return;
    setDirection(targetIdx > activeIdx ? 1 : -1);
    setActiveIdx(targetIdx);
  };

  const handleCardDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -55 || info.velocity.x < -380) {
      stepReview(1);
    } else if (info.offset.x > 55 || info.velocity.x > 380) {
      stepReview(-1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!isValidPersonName(authorName) || !isValidPersonName(city) || quote.trim().length < 10) {
      setSubmitErr(copy.errBasic);
      return;
    }
    if (phone.trim() && !isValidIndianMobile(phone.trim())) {
      setSubmitErr(copy.errPhone);
      return;
    }
    if (!dpdpConsent) {
      setSubmitErr(DPDP_CONSENT_ERROR[lang]);
      return;
    }

    setSubmitting(true);
    setSubmitErr(null);
    setSubmitMsg(null);

    const res = await submitReviewApi({
      authorName: authorName.trim(),
      city: city.trim(),
      serviceUsed: serviceUsed.trim(),
      rating,
      quote: quote.trim(),
      orderOrBookingRef: orderRef.trim() || undefined,
      phone: phone.trim() || undefined,
      _hp: botTrap || undefined,
    });
    setSubmitting(false);

    if (res.ok && res.data) {
      setSubmitMsg(res.data.message);
      setAuthorName('');
      setCity('');
      setQuote('');
      setOrderRef('');
      setPhone('');
      setRating(5);
      setDpdpConsent(false);
      return;
    }

    setSubmitErr(res.error || 'Could not submit review.');
  };

  const activeReview = reviews[activeIdx] ?? null;
  const nextOneReview = reviews.length > 1 ? reviews[(activeIdx + 1) % reviews.length] : null;
  const nextTwoReview = reviews.length > 2 ? reviews[(activeIdx + 2) % reviews.length] : null;

  return (
    <section
      onMouseEnter={() => setDeckPaused(true)}
      onMouseLeave={() => setDeckPaused(false)}
      className="relative w-full overflow-hidden border-t border-[#DF9D26]/25 bg-[#04150D] py-12 sm:py-16 text-[#F7F5EE]"
    >
      {/* Low-Key Emerald-Obsidian Spotlight + Haldi Rim Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 65% 42%, rgba(223, 157, 38, 0.16) 0%, rgba(12, 71, 45, 0.36) 38%, rgba(4, 21, 13, 0.98) 76%)',
        }}
      />

      {/* Shallow DOF Blurred Neem Leaves framing edges */}
      <img
        src="/images/neem-leaf-1.webp"
        alt=""
        aria-hidden="true"
        width={365}
        height={334}
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute top-10 -left-8 z-0 w-28 sm:w-36 opacity-45 blur-[3px] -rotate-12"
      />
      <img
        src="/images/neem-leaf-2.webp"
        alt=""
        aria-hidden="true"
        width={398}
        height={364}
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute bottom-16 -right-8 z-0 w-32 sm:w-40 opacity-45 blur-[3px] rotate-12"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <HeartHandshake className="h-5 w-5 text-[#DF9D26]" strokeWidth={1.6} />
              <h2 id="customer-reviews" className="font-serif text-2xl font-medium text-[#F7F5EE] sm:text-4xl">
                {t.testimonialsTitle}
              </h2>
              {gmbRating !== null && gmbCount > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#DF9D26]/45 bg-[#0C472D]/70 px-3 py-0.5 text-xs font-semibold text-[#F3C25A] backdrop-blur-sm">
                  <Star className="h-3.5 w-3.5 fill-[#DF9D26] text-[#DF9D26]" />
                  <span>{gmbRating.toFixed(1)} Google</span>
                  <span className="text-[#DDE6E0]/80">({gmbCount})</span>
                </span>
              )}
            </div>
            <p className="mt-1 text-xs sm:text-sm text-[#B7C9BE]">{copy.subtitleNoFake}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {gmbReviewUrl && (
              <a
                href={gmbReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F7F5EE]/25 bg-[#0C472D]/60 px-3.5 py-2 text-xs font-semibold text-[#F7F5EE] transition-transform active:scale-[0.97] hover:border-[#DF9D26]"
              >
                <span>{copy.googleCta}</span>
                <ExternalLink className="h-3 w-3 text-[#DF9D26]" />
              </a>
            )}

            <button
              type="button"
              onClick={() => {
                setFormOpen((v) => !v);
                setSubmitErr(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#DF9D26] px-4 py-2 text-xs font-bold text-[#04150D] transition-transform active:scale-[0.97] hover:bg-[#F3C25A]"
            >
              <MessageSquarePlus className="h-3.5 w-3.5" strokeWidth={1.9} />
              <span>{formOpen ? copy.closeBtn : copy.writeBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="text-xs font-semibold text-[#F3C25A] hover:underline px-1"
            >
              {t.ourStoryLink}
            </button>
          </div>
        </div>

        {/* Customer Review Submission Form (crisp cream contrast card when expanded) */}
        {formOpen && (
          <form
            onSubmit={handleSubmit}
            className="mt-6 rounded-2xl border border-[#DF9D26]/40 bg-[#FFFDF8] p-4 sm:p-6 space-y-4 text-[#1C2621] shadow-2xl"
          >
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
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-lg font-semibold text-[#0C472D]">{copy.formTitle}</h3>
              <div className="flex items-center gap-1" role="group" aria-label="Star rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`${star} stars`}
                    className="p-0.5 transition-transform active:scale-90"
                  >
                    <Star
                      className={`h-5 w-5 ${
                        star <= rating ? 'fill-[#DF9D26] text-[#DF9D26]' : 'text-[#DCD6C8]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder={copy.namePh}
                className="rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2 text-xs focus:border-[#0C472D] focus:outline-none"
              />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder={copy.cityPh}
                className="rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2 text-xs focus:border-[#0C472D] focus:outline-none"
              />
              <select
                value={serviceUsed}
                onChange={(e) => setServiceUsed(e.target.value)}
                aria-label={copy.servicePh}
                className="rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2 text-xs focus:border-[#0C472D] focus:outline-none"
              >
                {copy.serviceOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={orderRef}
                onChange={(e) => setOrderRef(e.target.value)}
                placeholder={copy.refPh}
                className="rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2 text-xs focus:border-[#0C472D] focus:outline-none"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={copy.phonePh}
                className="rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2 text-xs focus:border-[#0C472D] focus:outline-none"
              />
            </div>

            <textarea
              rows={2}
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder={copy.quotePh}
              className="w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2 text-xs focus:border-[#0C472D] focus:outline-none"
            />

            <DpdpConsentCheckbox
              id="review-dpdp-consent"
              checked={dpdpConsent}
              onChange={(v) => {
                setDpdpConsent(v);
                if (v && submitErr === DPDP_CONSENT_ERROR[lang]) setSubmitErr(null);
              }}
              lang={lang}
              purpose="review"
            />

            {submitErr && (
              <p className="rounded-xl border border-[#8E1B24]/30 bg-[#8E1B24]/10 px-3 py-2 text-xs font-medium text-[#8E1B24]">
                {submitErr}
              </p>
            )}
            {submitMsg && (
              <p className="rounded-xl border border-[#0C472D]/30 bg-[#EDEAE0] px-3 py-2 text-xs font-medium text-[#0C472D]">
                ✓ {submitMsg}
              </p>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full bg-[#0C472D] px-5 py-2.5 text-xs font-semibold text-[#F7F5EE] hover:bg-[#083521] disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin text-[#DF9D26]" />}
                <span>{copy.submitBtn}</span>
              </button>
            </div>
          </form>
        )}

        {/* Main Reviews Experience: Interactive 3D Tactile Spotlight Deck + Mosaic Ribbon */}
        {loading ? (
          <div className="mt-8 flex items-center justify-center py-12 text-xs text-[#B7C9BE]">
            <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#DF9D26]" />
            <span>Loading verified reviews...</span>
          </div>
        ) : reviews.length > 0 && activeReview ? (
          <div className="mt-8 space-y-6">
            {/* Asymmetric Spotlight Deck Theater */}
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Left Google Scoreboard + Tactile Controls */}
              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-3xl border border-[#DF9D26]/30 bg-[#072216]/85 p-5 backdrop-blur-md shadow-[0_20px_50px_-24px_rgba(0,0,0,0.85)]">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#DF9D26]/35 bg-[#FFFDF8]">
                      <GoogleBadgeIcon className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif text-lg font-semibold text-[#F7F5EE]">
                          {gmbPlaceName || 'MALI INDIA'}
                        </span>
                        <span className="rounded-full bg-[#DF9D26]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#F3C25A]">
                          Google Verified
                        </span>
                      </div>
                      {gmbRating !== null && gmbCount > 0 ? (
                        <div className="mt-1 flex items-center gap-1.5 text-xs">
                          <span className="font-serif text-2xl font-bold text-[#F3C25A]">
                            {gmbRating.toFixed(1)}
                          </span>
                          <span className="inline-flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, idx) => (
                              <Star
                                key={idx}
                                className="h-4 w-4 fill-[#DF9D26] text-[#DF9D26]"
                              />
                            ))}
                          </span>
                          <span className="text-[#B7C9BE]">
                            ({gmbCount}{' '}
                            {lang === 'hi' ? 'सत्यापित रिव्यू' : 'verified Google reviews'})
                          </span>
                        </div>
                      ) : (
                        <p className="mt-1 text-xs text-[#B7C9BE]">
                          Verified Google listing connected live
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Interactive Navigation Bar & Mode Toggle */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F7F5EE]/10 pt-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => stepReview(-1)}
                        aria-label="Previous review"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F7F5EE]/20 bg-[#04150D]/80 text-[#F7F5EE] transition-transform active:scale-95 hover:border-[#DF9D26] hover:text-[#DF9D26]"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <span className="min-w-[54px] text-center font-serif text-base font-semibold tracking-wider text-[#F3C25A]">
                        {String(activeIdx + 1).padStart(2, '0')} / {String(reviews.length).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={() => stepReview(1)}
                        aria-label="Next review"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DF9D26]/60 bg-[#DF9D26] text-[#04150D] transition-transform active:scale-95 hover:bg-[#F3C25A]"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowAllGrid((v) => !v)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#F7F5EE]/20 bg-[#0C472D]/60 px-3.5 py-2 text-xs font-semibold text-[#F7F5EE] transition-transform active:scale-[0.97] hover:border-[#DF9D26]"
                      >
                        {showAllGrid ? (
                          <Layers className="h-3.5 w-3.5 text-[#DF9D26]" />
                        ) : (
                          <LayoutGrid className="h-3.5 w-3.5 text-[#DF9D26]" />
                        )}
                        <span>
                          {showAllGrid
                            ? sCopy.hideGridBtn
                            : `${sCopy.showGridBtn} (${reviews.length})`}
                        </span>
                      </button>

                      {(gmbMapsUri || gmbReviewUrl) && (
                        <a
                          href={gmbMapsUri || gmbReviewUrl || undefined}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-[#DF9D26]/40 px-3 py-2 text-xs font-semibold text-[#F3C25A] hover:bg-[#DF9D26]/10"
                        >
                          <span>Maps</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <p className="flex items-center gap-1.5 px-1 text-[11px] text-[#B7C9BE]">
                  <Sparkles className="h-3.5 w-3.5 text-[#DF9D26]" />
                  <span>{sCopy.tapToSpotlight}</span>
                </p>
              </div>

              {/* Right Physical 3D Swipeable Card Stack */}
              <div className="relative lg:col-span-7 pt-6 sm:pt-8">
                {/* Monumental Upper Type in the Scene behind the Deck */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 z-0 flex items-baseline justify-between px-2 sm:px-4 select-none overflow-hidden"
                >
                  <span className="font-serif text-[3.1rem] sm:text-[5.5rem] font-bold tracking-tight text-[#DF9D26]/[0.20] leading-none">
                    {sCopy.bgWordTop}
                  </span>
                  <span className="font-serif text-[1.45rem] sm:text-[3rem] font-semibold uppercase tracking-widest text-[#F7F5EE]/[0.14] leading-none">
                    {sCopy.bgWordBottom}
                  </span>
                </div>

                <div className="relative mx-auto h-[420px] sm:h-[395px] max-w-xl mb-5">
                  {/* Stacked Back Depth Cards (+2 and +1) peeking seamlessly behind active card */}
                  {nextTwoReview && !prefersReducedMotion && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-0 rounded-3xl border border-[#F7F5EE]/10 bg-[#072216]/70 translate-y-5 scale-[0.91] -rotate-[1.6deg] opacity-40"
                    />
                  )}
                  {nextOneReview && (
                    <div
                      onClick={() => stepReview(1)}
                      aria-hidden="true"
                      className="cursor-pointer absolute inset-0 z-10 rounded-3xl border border-[#DF9D26]/25 bg-[#092C1D]/85 translate-y-2.5 scale-[0.955] rotate-[1.2deg] opacity-75 transition-opacity hover:opacity-95"
                    />
                  )}

                  {/* Active Draggable Front Review Card: Separate transition layer from drag layer so exit & swipe never clash */}
                  <AnimatePresence custom={direction} initial={false}>
                    <motion.div
                      key={activeReview.id}
                      custom={direction}
                      variants={prefersReducedMotion ? undefined : deckCardVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{
                        duration: prefersReducedMotion ? 0.14 : 0.34,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute inset-0 z-20"
                    >
                      <motion.div
                        drag={prefersReducedMotion ? false : 'x'}
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.22}
                        onDragEnd={handleCardDragEnd}
                        style={{ touchAction: 'pan-y' }}
                        className="relative flex h-full w-full flex-col justify-between cursor-grab active:cursor-grabbing overflow-hidden rounded-3xl border border-[#DF9D26]/55 bg-gradient-to-br from-[#0A2E1E] via-[#072115] to-[#05180F] p-5 sm:p-6 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.92)]"
                      >
                      {/* Celebratory Warm Rim Light Sweep on card settle */}
                      {!prefersReducedMotion && (
                        <motion.div
                          aria-hidden="true"
                          initial={{ x: '-90%', opacity: 0.75 }}
                          animate={{ x: '140%', opacity: 0 }}
                          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                          className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#F3C25A]/18 to-transparent"
                        />
                      )}

                      {/* Top Reviewer Profile & Source Pill */}
                      <div className="relative shrink-0 flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative">
                            <span
                              aria-hidden="true"
                              className={`absolute -inset-1 rounded-full blur-sm transition-colors duration-300 ${
                                celebratedIds[activeReview.id]
                                  ? 'bg-[#F3C25A]/55'
                                  : 'bg-[#DF9D26]/30'
                              }`}
                            />
                            <div className="relative">
                              <ReviewAuthorAvatar
                                name={activeReview.authorName}
                                photoUrl={activeReview.authorPhotoUrl}
                              />
                            </div>
                          </div>
                          <div className="min-w-0">
                            {activeReview.authorProfileUrl ? (
                              <a
                                href={activeReview.authorProfileUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block truncate font-serif text-lg sm:text-xl font-semibold text-[#F7F5EE] hover:text-[#F3C25A]"
                              >
                                {activeReview.authorName}
                              </a>
                            ) : (
                              <p className="truncate font-serif text-lg sm:text-xl font-semibold text-[#F7F5EE]">
                                {activeReview.authorName}
                              </p>
                            )}
                            <p className="truncate text-[11px] text-[#B7C9BE]">
                              {activeReview.relativeTime ||
                                formatReviewDate(activeReview.createdAt) ||
                                activeReview.city}
                              {activeReview.serviceUsed ? ` • ${activeReview.serviceUsed}` : ''}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#DF9D26]/40 bg-[#FFFDF8] px-2.5 py-1 text-[10.5px] font-bold text-[#0C472D]">
                          {activeReview.source === 'google' ? (
                            <>
                              <GoogleBadgeIcon className="h-3.5 w-3.5" />
                              <span>Google</span>
                            </>
                          ) : (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#0C472D]" />
                              <span>{copy.verifiedBadge}</span>
                            </>
                          )}
                        </span>
                      </div>

                      {/* Coordinated Star Wave Celebration */}
                      <div
                        className="mt-3.5 shrink-0 flex items-center gap-1"
                        aria-label={`${activeReview.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <motion.span
                            key={`${activeReview.id}-star-${idx}`}
                            initial={
                              prefersReducedMotion ? undefined : { scale: 0.65, opacity: 0.3 }
                            }
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{
                              type: 'spring',
                              bounce: 0.35,
                              duration: 0.36,
                              delay: prefersReducedMotion ? 0 : idx * 0.04,
                            }}
                          >
                            <Star
                              className={`h-4 w-4 drop-shadow-[0_0_6px_rgba(223,157,38,0.45)] ${
                                idx < activeReview.rating
                                  ? 'fill-[#DF9D26] text-[#DF9D26]'
                                  : 'text-[#4A5951]'
                              }`}
                            />
                          </motion.span>
                        ))}
                        <span className="ml-2 text-[10.5px] font-semibold uppercase tracking-wider text-[#F3C25A]">
                          {sCopy.spotlightPill}
                        </span>
                      </div>

                      {/* Scrollable Quote + Warm Owner Reply inside Consistent Stage */}
                      <div className="my-3 flex-1 min-h-0 overflow-y-auto pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        {activeReview.ratingOnly || !activeReview.quote.trim() ? (
                          <div className="flex h-full items-center">
                            <p className="inline-flex items-center gap-2 rounded-2xl border border-[#DF9D26]/40 bg-[#0C472D]/60 px-4 py-3 text-xs sm:text-sm font-medium text-[#F3C25A]">
                              <Sparkles className="h-4 w-4 shrink-0 text-[#DF9D26]" />
                              <span>
                                {lang === 'hi'
                                  ? 'Google Maps पर 5-स्टार सत्यापित रेटिंग'
                                  : lang === 'hinglish'
                                    ? 'Google Maps par 5-star verified rating'
                                    : '5-star verified rating on Google Maps'}
                              </span>
                            </p>
                          </div>
                        ) : (
                          <p className="text-sm sm:text-[15.5px] leading-relaxed text-[#F7F5EE]/95">
                            “{activeReview.quote}”
                          </p>
                        )}

                        {activeReview.ownerReply && (
                          <div className="mt-3 rounded-r-xl border-l-2 border-[#DF9D26] bg-[#0C472D]/45 px-3.5 py-2.5 text-xs leading-relaxed text-[#DDE6E0]">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-[#F3C25A]">
                              {lang === 'hi' ? 'Mali India का जवाब' : 'Response from Mali India'}
                            </p>
                            <p className="mt-1 line-clamp-3">{activeReview.ownerReply}</p>
                          </div>
                        )}
                      </div>

                      {/* Interactive Footer: Swipe Cue + Joyful Gold Sparkle Burst + Google Maps Link */}
                      <div className="relative shrink-0 flex flex-wrap items-center justify-between gap-2 border-t border-[#F7F5EE]/10 pt-3">
                        <span className="text-[10.5px] text-[#B7C9BE]">{sCopy.swipeHint}</span>

                        <div className="relative flex items-center gap-2.5">
                          {/* Celebratory micro-sparks burst when user taps Heart */}
                          {!prefersReducedMotion && celebratedIds[activeReview.id] && (
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute -top-2 left-4 flex items-center justify-center"
                            >
                              {[
                                { x: -16, y: -22, d: 0 },
                                { x: 0, y: -28, d: 0.04 },
                                { x: 16, y: -20, d: 0.08 },
                                { x: -9, y: -14, d: 0.12 },
                                { x: 11, y: -15, d: 0.06 },
                              ].map((sp, spIdx) => (
                                <motion.span
                                  key={`${activeReview.id}-sp-${spIdx}`}
                                  initial={{ opacity: 0.95, scale: 0.4, x: 0, y: 0 }}
                                  animate={{ opacity: 0, scale: 1.15, x: sp.x, y: sp.y }}
                                  transition={{
                                    duration: 0.72,
                                    delay: sp.d,
                                    ease: [0.16, 1, 0.3, 1],
                                  }}
                                  className="absolute h-1.5 w-1.5 rounded-full bg-[#F3C25A] shadow-[0_0_8px_#DF9D26]"
                                />
                              ))}
                            </div>
                          )}

                          <motion.button
                            type="button"
                            whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              setCelebratedIds((prev) => ({
                                ...prev,
                                [activeReview.id]: !prev[activeReview.id],
                              }));
                            }}
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                              celebratedIds[activeReview.id]
                                ? 'border-[#DF9D26] bg-[#DF9D26]/20 text-[#F3C25A]'
                                : 'border-[#F7F5EE]/20 bg-[#04150D]/60 text-[#DDE6E0] hover:border-[#DF9D26]/60'
                            }`}
                          >
                            <Heart
                              className={`h-3 w-3 ${
                                celebratedIds[activeReview.id]
                                  ? 'fill-[#DF9D26] text-[#DF9D26]'
                                  : 'text-[#DF9D26]'
                              }`}
                            />
                            <span>
                              {celebratedIds[activeReview.id]
                                ? sCopy.heartedBtn
                                : sCopy.heartBtn}
                            </span>
                          </motion.button>

                          {activeReview.authorProfileUrl && (
                            <a
                              href={activeReview.authorProfileUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F3C25A] hover:underline"
                            >
                              <span>Google Maps</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </div>
                      </motion.div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Smooth Pause-on-Hover Dual-Loop Reviewer Mosaic Selector Ribbon */}
            <div className="group relative overflow-hidden py-1">
              <div className="flex w-max gap-2.5 animate-mali-marquee">
                {[...reviews, ...reviews].map((rev, dupIdx) => {
                  const realIdx = dupIdx % reviews.length;
                  const isActive = realIdx === activeIdx;
                  return (
                    <button
                      key={`${rev.id}-${dupIdx}`}
                      type="button"
                      onClick={() => jumpToReview(realIdx)}
                      className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-left transition-all active:scale-95 ${
                        isActive
                          ? 'border-[#DF9D26] bg-[#0C472D] text-[#F7F5EE] shadow-[0_0_16px_rgba(223,157,38,0.28)]'
                          : 'border-[#F7F5EE]/15 bg-[#072216]/80 text-[#DDE6E0] hover:border-[#DF9D26]/60'
                      }`}
                    >
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#DF9D26] text-[10px] font-bold text-[#04150D]">
                        {(rev.authorName.trim()[0] || 'G').toUpperCase()}
                      </span>
                      <span className="max-w-[115px] truncate text-[11px] font-semibold">
                        {rev.authorName}
                      </span>
                      <span className="text-[10px] text-[#DF9D26]">★5</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Expandable Full Courtyard Grid of All 19 Verified Reviews */}
            <AnimatePresence initial={false}>
              {showAllGrid && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2 lg:grid-cols-4 text-[#1C2621]"
                >
                  {reviews.slice(0, 24).map((item) => (
                    <ReviewCard
                      key={item.id}
                      item={item}
                      googleBadge={copy.googleBadge}
                      verifiedBadge={copy.verifiedBadge}
                      lang={lang}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <div className="mt-6 space-y-4 text-[#1C2621]">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="courtyard-card rounded-2xl p-4 flex flex-col gap-2"
                >
                  <div className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCD6C8] bg-[#EDEAE0]">
                    {renderPillarIcon(pillar.icon)}
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#0C472D]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#4A5951]">{pillar.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-[#B7C9BE]">{copy.emptyNotice}</p>
          </div>
        )}

        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-[#B7C9BE]">
          <Home className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
          <span>{t.needHelpPick}</span>
          <button
            type="button"
            onClick={() => onNavigate('/consult')}
            className="font-semibold text-[#F3C25A] underline"
          >
            {t.bookLiveCheckupLink}
          </button>
        </div>
      </div>
    </section>
  );
};
