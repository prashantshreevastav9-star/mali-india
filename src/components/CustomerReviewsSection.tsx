import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  HeartHandshake,
  Home,
  Loader2,
  MessageSquarePlus,
  ShieldCheck,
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
  submitReviewApi,
  type PublicReview,
} from '../utils/api';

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
      title: '24-Hr Replacement Guarantee',
      desc: 'Share a continuous unboxing clip within 24 hours of delivery for a prompt free replacement.',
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
      title: '24-घंटे रिप्लेसमेंट गारंटी',
      desc: 'डिलीवरी के 24 घंटे के भीतर बिना कटा अनबॉक्सिंग वीडियो भेजने पर तुरंत मुफ्त रिप्लेसमेंट।',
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
      title: '24-Hr Unboxing Guarantee',
      desc: 'Transit me kisi bhi nuksan par 24 ghante ke andar unboxing video bhejein — free replacement.',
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
    serviceOptions: [
      'पौधा ऑर्डर (Pan-India)',
      'शुद्ध वर्मीकम्पोस्ट व जैविक खाद',
      '₹99 लाइव वीडियो जांच',
      'इंदौर 15-दिवसीय होम माली सेवा',
      'नीम तेल व गुलाब बूस्टर',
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
    serviceOptions: [
      'Live Plant Order',
      'Pure Vermicompost & Organic Khaad',
      '₹99 Live Video Checkup',
      'Indore 15-Day Home Mali Care',
      'Neem Oil & Flowering Booster',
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

export const CustomerReviewsSection: React.FC<CustomerReviewsSectionProps> = ({
  onNavigate,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].home;
  const copy = REVIEWS_COPY[lang];
  const pillars = TRUST_PILLARS[lang];

  const [reviews, setReviews] = useState<PublicReview[]>([]);
  const [gmbRating, setGmbRating] = useState<number | null>(null);
  const [gmbCount, setGmbCount] = useState(0);
  const [gmbReviewUrl, setGmbReviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [formOpen, setFormOpen] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [city, setCity] = useState('');
  const [serviceUsed, setServiceUsed] = useState(copy.serviceOptions[0]);
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [orderRef, setOrderRef] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState<string | null>(null);
  const [submitErr, setSubmitErr] = useState<string | null>(null);

  useEffect(() => {
    setServiceUsed(copy.serviceOptions[0]);
  }, [lang]);

  useEffect(() => {
    let cancelled = false;
    fetchPublicReviewsApi()
      .then((res) => {
        if (cancelled) return;
        if (res.ok && res.data) {
          setReviews(res.data.reviews);
          setGmbRating(res.data.gmb.rating);
          setGmbCount(res.data.gmb.totalRatings);
          setGmbReviewUrl(res.data.gmb.reviewUrl);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!authorName.trim() || !city.trim() || quote.trim().length < 10) {
      setSubmitErr(copy.errBasic);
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
      return;
    }

    setSubmitErr(res.error || 'Could not submit review.');
  };

  return (
    <section className="border-t border-[#DCD6C8] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <HeartHandshake className="h-5 w-5 text-[#A84A2D]" strokeWidth={1.5} />
              <h2 className="font-serif text-2xl font-medium text-[#0C472D] sm:text-3xl">
                {t.testimonialsTitle}
              </h2>
              {gmbRating !== null && gmbCount > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#DF9D26]/50 bg-[#FFFDF8] px-2.5 py-0.5 text-xs font-semibold text-[#0C472D]">
                  <Star className="h-3.5 w-3.5 fill-[#DF9D26] text-[#DF9D26]" />
                  <span>{gmbRating.toFixed(1)} Google</span>
                  <span className="text-[#4A5951]">({gmbCount})</span>
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-[#4A5951]">{copy.subtitleNoFake}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {gmbReviewUrl && (
              <a
                href={gmbReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD6C8] bg-[#FFFDF8] px-3.5 py-1.5 text-xs font-semibold text-[#0C472D] hover:border-[#0C472D]"
              >
                <span>{copy.googleCta}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}

            <button
              type="button"
              onClick={() => {
                setFormOpen((v) => !v);
                setSubmitErr(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0C472D] bg-[#0C472D] px-3.5 py-1.5 text-xs font-semibold text-[#F7F5EE] hover:bg-[#083521]"
            >
              <MessageSquarePlus className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.7} />
              <span>{formOpen ? copy.closeBtn : copy.writeBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="text-xs font-semibold text-[#0C472D] hover:underline"
            >
              {t.ourStoryLink}
            </button>
          </div>
        </div>

        {/* Customer Review Submission Form */}
        {formOpen && (
          <form
            onSubmit={handleSubmit}
            className="mt-5 rounded-2xl border border-[#0C472D]/25 bg-[#FFFDF8] p-4 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-lg font-semibold text-[#0C472D]">{copy.formTitle}</h3>
              <div className="flex items-center gap-1" role="group" aria-label="Star rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`${star} stars`}
                    className="p-0.5"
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

        {/* Live Verified / GMB Reviews OR Authentic Trust Pillars (never fake placeholder reviews) */}
        {loading ? (
          <div className="mt-6 flex items-center justify-center py-8 text-xs text-[#4A5951]">
            <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#0C472D]" />
            <span>Loading verified reviews...</span>
          </div>
        ) : reviews.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {reviews.slice(0, 8).map((item) => (
              <blockquote
                key={item.id}
                className="courtyard-card flex flex-col justify-between rounded-2xl p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-3.5 w-3.5 ${
                            idx < item.rating ? 'fill-[#DF9D26] text-[#DF9D26]' : 'text-[#DCD6C8]'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#EDEAE0] px-2 py-0.5 text-[10px] font-semibold text-[#0C472D]">
                      <CheckCircle2 className="h-3 w-3 text-[#0C472D]" />
                      {item.source === 'google' ? copy.googleBadge : copy.verifiedBadge}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#1C2621]">“{item.quote}”</p>
                </div>

                <footer className="mt-3 border-t border-[#DCD6C8] pt-2.5">
                  <p className="font-serif text-base font-semibold text-[#0C472D]">
                    {item.authorName}
                  </p>
                  <p className="text-[11px] text-[#4A5951]">
                    {item.city} • {item.serviceUsed}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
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
            <p className="text-center text-xs text-[#4A5951]">{copy.emptyNotice}</p>
          </div>
        )}

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#4A5951]">
          <Home className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.5} />
          <span>{t.needHelpPick}</span>
          <button
            type="button"
            onClick={() => onNavigate('/consult')}
            className="font-semibold text-[#0C472D] underline"
          >
            {t.bookLiveCheckupLink}
          </button>
        </div>
      </div>
    </section>
  );
};
