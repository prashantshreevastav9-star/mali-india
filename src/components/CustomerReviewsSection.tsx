import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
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
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  Truck,
  Video,
  X,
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

const MARQUEE_UI: Record<
  Language,
  {
    autoLabel: string;
    pausedLabel: string;
    streamHint: string;
    heartBtn: string;
    heartedBtn: string;
    showGridBtn: string;
    hideGridBtn: string;
    readFull: string;
    ownerReplyTag: string;
  }
> = {
  en: {
    autoLabel: 'Auto-Scrolling',
    pausedLabel: 'Paused',
    streamHint: 'Hover or tap any card to pause & read in full',
    heartBtn: 'Loved this',
    heartedBtn: 'Thanked!',
    showGridBtn: 'View All',
    hideGridBtn: 'Close Grid',
    readFull: 'Read full →',
    ownerReplyTag: 'Response from Mali India',
  },
  hi: {
    autoLabel: 'ऑटो-स्क्रॉल चालू',
    pausedLabel: 'रुका हुआ',
    streamHint: 'रुकने या पूरा पढ़ने के लिए किसी भी कार्ड पर टैप करें',
    heartBtn: 'बहुत पसंद',
    heartedBtn: 'धन्यवाद!',
    showGridBtn: 'सभी देखें',
    hideGridBtn: 'ग्रिड बंद करें',
    readFull: 'पूरा पढ़ें →',
    ownerReplyTag: 'Mali India का जवाब',
  },
  hinglish: {
    autoLabel: 'Auto-Scroll On',
    pausedLabel: 'Paused',
    streamHint: 'Pause karne ya poora padhne ke liye card par hover/tap karein',
    heartBtn: 'Mast Laga',
    heartedBtn: 'Shukriya!',
    showGridBtn: 'Sabhi Dekhein',
    hideGridBtn: 'Grid Band Karein',
    readFull: 'Poora Padhein →',
    ownerReplyTag: 'Mali India Ka Jawab',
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

const ReviewAuthorAvatar: React.FC<{
  name: string;
  photoUrl?: string;
  glowRing?: boolean;
}> = ({ name, photoUrl, glowRing = false }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const initial = (name.trim()[0] || 'G').toUpperCase();

  if (photoUrl && !imgFailed) {
    return (
      <img
        src={photoUrl}
        alt={name}
        width={40}
        height={40}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-10 w-10 shrink-0 rounded-full object-cover ${
          glowRing
            ? 'border border-[#DF9D26]/60 ring-2 ring-[#DF9D26]/30 shadow-[0_0_16px_rgba(223,157,38,0.28)]'
            : 'border border-[#DCD6C8]'
        }`}
      />
    );
  }

  return (
    <span
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-serif text-sm font-bold ${
        glowRing
          ? 'bg-gradient-to-br from-[#F3C25A] to-[#DF9D26] text-[#04150D] ring-2 ring-[#DF9D26]/35 shadow-[0_0_16px_rgba(223,157,38,0.3)]'
          : 'bg-[#0C472D] text-[#F7F5EE]'
      }`}
    >
      {initial}
    </span>
  );
};

/* Static Cream Courtyard Card used when the user opens "View All (N)" full grid */
const CourtyardReviewCard: React.FC<{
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

/* Studio-Grade Obsidian-Gold Gliding Review Card inside Side-by-Side Auto-Scroll Marquee */
const StudioMarqueeCard: React.FC<{
  item: PublicReview;
  celebrated: boolean;
  onCelebrate: (id: string) => void;
  onOpenModal: (item: PublicReview) => void;
  verifiedBadge: string;
  readFullLabel: string;
  heartBtn: string;
  heartedBtn: string;
  ownerReplyTag: string;
  lang: Language;
  reverseSheenDelay?: boolean;
}> = ({
  item,
  celebrated,
  onCelebrate,
  onOpenModal,
  verifiedBadge,
  readFullLabel,
  heartBtn,
  heartedBtn,
  ownerReplyTag,
  lang,
  reverseSheenDelay = false,
}) => {
  const dateLabel = item.relativeTime || formatReviewDate(item.createdAt);
  const needsFullModal =
    item.quote.length > 155 || (item.ownerReply ? item.ownerReply.length > 105 : false);

  return (
    <article className="relative flex w-[288px] sm:w-[355px] shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-[#DF9D26]/40 bg-gradient-to-br from-[#0B3221]/95 via-[#072115]/95 to-[#04140D] p-5 shadow-[0_18px_42px_-16px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#DF9D26] hover:shadow-[0_24px_48px_-14px_rgba(223,157,38,0.34)]">
      {/* Liquid Gold Metallic Diagonal Light Sheen Sweep */}
      <span
        aria-hidden="true"
        style={reverseSheenDelay ? { animationDelay: '2.8s' } : undefined}
        className="animate-mali-sheen pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#F3C25A]/12 to-transparent"
      />

      <div className="relative z-10">
        {/* Top Reviewer Identity Bar */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <ReviewAuthorAvatar
              name={item.authorName}
              photoUrl={item.authorPhotoUrl}
              glowRing
            />
            <div className="min-w-0">
              {item.authorProfileUrl ? (
                <a
                  href={item.authorProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate font-serif text-base font-semibold text-[#F7F5EE] hover:text-[#F3C25A]"
                >
                  {item.authorName}
                </a>
              ) : (
                <p className="truncate font-serif text-base font-semibold text-[#F7F5EE]">
                  {item.authorName}
                </p>
              )}
              <p className="truncate text-[11px] text-[#B7C9BE]">
                {dateLabel || (item.source === 'google' ? 'Google Maps' : item.city)}
              </p>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#DF9D26]/35 bg-[#04150D]/80 px-2.5 py-0.5 text-[10px] font-semibold text-[#F3C25A]">
            {item.source === 'google' ? (
              <>
                <GoogleBadgeIcon className="h-3 w-3" />
                <span>Google</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="h-3 w-3 text-[#DF9D26]" />
                <span>{verifiedBadge}</span>
              </>
            )}
          </span>
        </div>

        {/* 5-Star Rating + Celebrated Heart Button */}
        <div className="mt-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                className={`h-4 w-4 ${
                  idx < item.rating ? 'fill-[#DF9D26] text-[#DF9D26]' : 'text-[#4A5951]'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => onCelebrate(item.id)}
            aria-pressed={celebrated}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold transition-all active:scale-90 ${
              celebrated
                ? 'border-[#DF9D26] bg-[#DF9D26] text-[#04150D] shadow-[0_0_16px_rgba(223,157,38,0.45)]'
                : 'border-[#F7F5EE]/15 bg-[#04150D]/70 text-[#DDE6E0] hover:border-[#DF9D26]/70'
            }`}
          >
            <Heart
              className={`h-3 w-3 ${
                celebrated ? 'fill-[#04150D] text-[#04150D]' : 'text-[#DF9D26]'
              }`}
            />
            <span>{celebrated ? heartedBtn : heartBtn}</span>
          </button>
        </div>

        {/* Quote or Verified 5-Star Rating Pill */}
        {item.ratingOnly || !item.quote.trim() ? (
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-[#DF9D26]/35 bg-[#04150D]/75 px-3 py-2 text-xs font-medium text-[#F3C25A]">
            <Sparkles className="h-3.5 w-3.5 text-[#DF9D26]" />
            <span>
              {lang === 'hi'
                ? 'Google Maps पर 5-स्टार सत्यापित रेटिंग'
                : lang === 'hinglish'
                  ? 'Google Maps par 5-star verified rating'
                  : '5-star verified rating on Google Maps'}
            </span>
          </p>
        ) : (
          <div className="mt-3">
            <blockquote className="line-clamp-4 font-serif text-[15px] leading-relaxed text-[#F7F5EE]">
              “{item.quote}”
            </blockquote>
            {needsFullModal && (
              <button
                type="button"
                onClick={() => onOpenModal(item)}
                className="mt-1.5 text-[11px] font-semibold text-[#F3C25A] hover:underline"
              >
                {readFullLabel}
              </button>
            )}
          </div>
        )}

        {/* Owner Reply Preview */}
        {item.ownerReply && (
          <div className="mt-3 rounded-r-xl border-l-2 border-[#DF9D26] bg-[#04150D]/75 px-3 py-2 text-[11px] leading-relaxed text-[#DDE6E0]">
            <p className="text-[9.5px] font-bold uppercase tracking-wider text-[#F3C25A]">
              {ownerReplyTag}
            </p>
            <p className="mt-0.5 line-clamp-2 text-[#DDE6E0]/90">{item.ownerReply}</p>
          </div>
        )}
      </div>

      {/* Bottom Source Bar */}
      <footer className="relative z-10 mt-4 flex items-center justify-between gap-2 border-t border-[#F7F5EE]/12 pt-2.5 text-[11px] text-[#B7C9BE]">
        <span className="truncate">
          {item.source === 'google'
            ? lang === 'hi'
              ? 'Google Verified ग्राहक'
              : 'Verified Google Review'
            : `${item.city} • ${item.serviceUsed}`}
        </span>
        {item.authorProfileUrl && (
          <a
            href={item.authorProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Read ${item.authorName} on Google Maps`}
            className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#F3C25A] hover:underline"
          >
            <span>Google</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </footer>
    </article>
  );
};

export const CustomerReviewsSection: React.FC<CustomerReviewsSectionProps> = ({
  onNavigate,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].home;
  const copy = REVIEWS_COPY[lang];
  const mCopy = MARQUEE_UI[lang];
  const pillars = TRUST_PILLARS[lang];
  const prefersReducedMotion = useReducedMotion();

  const [reviews, setReviews] = useState<PublicReview[]>([]);
  const [gmbPlaceName, setGmbPlaceName] = useState<string | null>(null);
  const [gmbRating, setGmbRating] = useState<number | null>(null);
  const [gmbCount, setGmbCount] = useState(0);
  const [gmbReviewUrl, setGmbReviewUrl] = useState<string | null>(null);
  const [gmbMapsUri, setGmbMapsUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [marqueePaused, setMarqueePaused] = useState(false);
  const [showAllGrid, setShowAllGrid] = useState(false);
  const [celebratedIds, setCelebratedIds] = useState<Record<string, boolean>>({});
  const [inspectedIdx, setInspectedIdx] = useState<number | null>(null);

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

  useEffect(() => {
    if (inspectedIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectedIdx(null);
      if (e.key === 'ArrowRight' && reviews.length > 0) {
        setInspectedIdx((prev) =>
          prev === null ? 0 : (prev + 1) % reviews.length
        );
      }
      if (e.key === 'ArrowLeft' && reviews.length > 0) {
        setInspectedIdx((prev) =>
          prev === null ? 0 : (prev - 1 + reviews.length) % reviews.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [inspectedIdx, reviews.length]);

  const handleCelebrate = (id: string) => {
    setCelebratedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleOpenModal = (item: PublicReview) => {
    const found = reviews.findIndex((r) => r.id === item.id);
    if (found >= 0) setInspectedIdx(found);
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

  const splitRows = reviews.length >= 6;
  const rowOne = splitRows ? reviews.filter((_, idx) => idx % 2 === 0) : reviews;
  const rowTwo = splitRows ? reviews.filter((_, idx) => idx % 2 === 1) : [];
  const inspectedReview =
    inspectedIdx !== null ? reviews[inspectedIdx] ?? null : null;

  return (
    <section className="relative w-full overflow-hidden border-t border-[#DF9D26]/25 bg-[#04150D] py-12 sm:py-16 text-[#F7F5EE]">
      {/* Low-Key Emerald-Obsidian Spotlight + Haldi Rim Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 65% 42%, rgba(223, 157, 38, 0.16) 0%, rgba(12, 71, 45, 0.36) 38%, rgba(4, 21, 13, 0.98) 76%)',
        }}
      />

      {/* Shallow DOF Blurred Neem Leaves framing outer corners */}
      <img
        src="/images/neem-leaf-1.webp"
        alt=""
        aria-hidden="true"
        width={361}
        height={330}
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute top-10 -left-8 z-0 w-28 sm:w-36 opacity-40 blur-[3px] -rotate-12"
      />
      <img
        src="/images/neem-leaf-2.webp"
        alt=""
        aria-hidden="true"
        width={390}
        height={360}
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute bottom-16 -right-8 z-0 w-32 sm:w-40 opacity-40 blur-[3px] rotate-12"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Heading & Verified Google Badge */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <HeartHandshake className="h-5 w-5 text-[#DF9D26]" strokeWidth={1.6} />
              <h2
                id="customer-reviews"
                className="font-serif text-2xl font-medium text-[#F7F5EE] sm:text-4xl"
              >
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

        {/* Customer Review Submission Form */}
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

        {/* Main Continuous Side-by-Side Auto-Scrolling Reviews Showcase */}
        {loading ? (
          <div className="mt-8 flex items-center justify-center py-12 text-xs text-[#B7C9BE]">
            <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#DF9D26]" />
            <span>Loading verified reviews...</span>
          </div>
        ) : reviews.length > 0 ? (
          <div className="mt-7 space-y-5">
            {/* Scoreboard + Continuous Scroll Control Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DF9D26]/30 bg-[#072216]/85 px-4 py-3 backdrop-blur-md">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DF9D26]/35 bg-[#FFFDF8]">
                  <GoogleBadgeIcon className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-serif text-base font-semibold text-[#F7F5EE]">
                      {gmbPlaceName || 'MALI INDIA'}
                    </span>
                    {gmbRating !== null && gmbCount > 0 && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#F3C25A]">
                        <span>{gmbRating.toFixed(1)}</span>
                        <Star className="h-3.5 w-3.5 fill-[#DF9D26] text-[#DF9D26]" />
                        <span className="text-[#B7C9BE]">
                          ({gmbCount}{' '}
                          {lang === 'hi' ? 'सत्यापित रिव्यू' : 'verified reviews'})
                        </span>
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#B7C9BE]">{mCopy.streamHint}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMarqueePaused((v) => !v)}
                  aria-pressed={!marqueePaused}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all active:scale-95 ${
                    !marqueePaused
                      ? 'border-[#DF9D26]/70 bg-[#0C472D]/85 text-[#F3C25A]'
                      : 'border-[#F7F5EE]/20 bg-[#04150D]/80 text-[#DDE6E0]'
                  }`}
                >
                  {marqueePaused ? (
                    <Play className="h-3.5 w-3.5 text-[#DF9D26]" />
                  ) : (
                    <Pause className="h-3.5 w-3.5 text-[#DF9D26]" />
                  )}
                  <span>{marqueePaused ? mCopy.pausedLabel : mCopy.autoLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowAllGrid((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F7F5EE]/20 bg-[#0C472D]/60 px-3.5 py-1.5 text-xs font-semibold text-[#F7F5EE] transition-transform active:scale-95 hover:border-[#DF9D26]"
                >
                  {showAllGrid ? (
                    <Layers className="h-3.5 w-3.5 text-[#DF9D26]" />
                  ) : (
                    <LayoutGrid className="h-3.5 w-3.5 text-[#DF9D26]" />
                  )}
                  <span>
                    {showAllGrid
                      ? mCopy.hideGridBtn
                      : `${mCopy.showGridBtn} (${reviews.length})`}
                  </span>
                </button>

                {(gmbMapsUri || gmbReviewUrl) && (
                  <a
                    href={gmbMapsUri || gmbReviewUrl || undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#DF9D26]/40 px-3 py-1.5 text-xs font-semibold text-[#F3C25A] hover:bg-[#DF9D26]/10"
                  >
                    <span>Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Dual-Row Continuous Edge-Masked Obsidian-Gold Review Streams */}
            <div
              className={`mali-marquee-group space-y-4 ${
                marqueePaused || formOpen || inspectedReview || prefersReducedMotion
                  ? 'mali-marquee-paused'
                  : ''
              }`}
            >
              {/* Stream 1: Continuous Right-to-Left Glide */}
              <div className="relative overflow-hidden py-1.5 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
                <div className="flex w-max gap-4 animate-mali-marquee-slow">
                  {[...rowOne, ...rowOne].map((item, dupIdx) => (
                    <StudioMarqueeCard
                      key={`r1-${item.id}-${dupIdx}`}
                      item={item}
                      celebrated={!!celebratedIds[item.id]}
                      onCelebrate={handleCelebrate}
                      onOpenModal={handleOpenModal}
                      verifiedBadge={copy.verifiedBadge}
                      readFullLabel={mCopy.readFull}
                      heartBtn={mCopy.heartBtn}
                      heartedBtn={mCopy.heartedBtn}
                      ownerReplyTag={mCopy.ownerReplyTag}
                      lang={lang}
                    />
                  ))}
                </div>
              </div>

              {/* Stream 2: Opposing Left-to-Right Counter-Drift when 6+ live reviews */}
              {rowTwo.length > 0 && (
                <div className="relative overflow-hidden py-1.5 [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
                  <div className="flex w-max gap-4 animate-mali-marquee-reverse">
                    {[...rowTwo, ...rowTwo].map((item, dupIdx) => (
                      <StudioMarqueeCard
                        key={`r2-${item.id}-${dupIdx}`}
                        item={item}
                        celebrated={!!celebratedIds[item.id]}
                        onCelebrate={handleCelebrate}
                        onOpenModal={handleOpenModal}
                        verifiedBadge={copy.verifiedBadge}
                        readFullLabel={mCopy.readFull}
                        heartBtn={mCopy.heartBtn}
                        heartedBtn={mCopy.heartedBtn}
                        ownerReplyTag={mCopy.ownerReplyTag}
                        lang={lang}
                        reverseSheenDelay
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Expandable Full Courtyard Grid of All Verified Reviews */}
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
                    <CourtyardReviewCard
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

      {/* Full-Text Verified Review Spotlight Lightbox Modal */}
      <AnimatePresence>
        {inspectedReview && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            onClick={() => setInspectedIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={inspectedReview.authorName}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl border border-[#DF9D26]/50 bg-[#072115] p-6 text-[#F7F5EE] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setInspectedIdx(null)}
                aria-label="Close review"
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F7F5EE]/20 bg-[#04150D] text-[#DDE6E0] hover:border-[#DF9D26]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-3 pr-10">
                <ReviewAuthorAvatar
                  name={inspectedReview.authorName}
                  photoUrl={inspectedReview.authorPhotoUrl}
                  glowRing
                />
                <div>
                  <p className="font-serif text-lg font-semibold text-[#F7F5EE]">
                    {inspectedReview.authorName}
                  </p>
                  <p className="text-xs text-[#B7C9BE]">
                    {inspectedReview.relativeTime ||
                      formatReviewDate(inspectedReview.createdAt) ||
                      inspectedReview.city}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`h-4 w-4 ${
                      idx < inspectedReview.rating
                        ? 'fill-[#DF9D26] text-[#DF9D26]'
                        : 'text-[#4A5951]'
                    }`}
                  />
                ))}
              </div>

              <p className="mt-4 max-h-60 overflow-y-auto pr-1 font-serif text-base leading-relaxed text-[#F7F5EE]">
                “{inspectedReview.quote}”
              </p>

              {inspectedReview.ownerReply && (
                <div className="mt-4 rounded-r-xl border-l-2 border-[#DF9D26] bg-[#04150D]/80 px-3.5 py-2.5 text-xs leading-relaxed text-[#DDE6E0]">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#F3C25A]">
                    {mCopy.ownerReplyTag}
                  </p>
                  <p className="mt-1">{inspectedReview.ownerReply}</p>
                </div>
              )}

              <div className="mt-5 flex items-center justify-between border-t border-[#F7F5EE]/15 pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setInspectedIdx((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + reviews.length) % reviews.length
                      )
                    }
                    aria-label="Previous review"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F7F5EE]/20 bg-[#04150D] text-[#F7F5EE] hover:border-[#DF9D26]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setInspectedIdx((prev) =>
                        prev === null ? 0 : (prev + 1) % reviews.length
                      )
                    }
                    aria-label="Next review"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DF9D26] bg-[#DF9D26] text-[#04150D] hover:bg-[#F3C25A]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {inspectedReview.authorProfileUrl && (
                  <a
                    href={inspectedReview.authorProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DF9D26]/40 px-3.5 py-1.5 text-xs font-semibold text-[#F3C25A] hover:bg-[#DF9D26]/10"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
