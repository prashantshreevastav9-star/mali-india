import React from 'react';
import {
  Building2,
  Check,
  Gift,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  SunMedium,
  Truck,
} from 'lucide-react';
import { COMBO_PACKS } from '../data/coreProducts';
import { localizeProduct } from '../i18n/catalogHi';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import type { Product } from '../types';
import { formatINR } from '../utils/format';
import { FREE_SHIPPING_THRESHOLD } from '../utils/shipping';
import { buildWhatsAppLink } from '../utils/whatsapp';

interface SmartValueAndGiftingProps {
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const COMPARE_IDS = [
  'combo-pest-ant-shield',
  'combo-gulab-gudhal-bloom',
  'combo-terrace-potting-pro',
];

const COPY: Record<
  Language,
  {
    compareEyebrow: string;
    compareTitle: string;
    compareSubtitle: string;
    popularTag: string;
    addBtn: string;
    viewBtn: string;
    freeShipTag: string;
    belowShipTag: string;
    tierLabels: Record<string, string>;
    giftEyebrow: string;
    giftTitle: string;
    giftSubtitle: string;
    quoteCta: string;
    services: Array<{
      id: string;
      tag: string;
      title: string;
      desc: string;
      points: string[];
      waMessage: string;
    }>;
  }
> = {
  en: {
    compareEyebrow: 'Smart Value Comparison',
    compareTitle: 'Pick the Right Kit — Save Real MRP & Shipping',
    compareSubtitle:
      'Transparent bundle math vs buying single pouches separately. Zero hidden markup — orders ₹699+ unlock All-India FREE Shipping automatically.',
    popularTag: '★ Most Chosen by Smart Gardeners',
    addBtn: 'Add Kit',
    viewBtn: 'Details',
    freeShipTag: 'All-India FREE Shipping Included',
    belowShipTag: `Add ₹${FREE_SHIPPING_THRESHOLD - 499}+ more to waive shipping`,
    tierLabels: {
      'combo-pest-ant-shield': 'Quick Rescue',
      'combo-gulab-gudhal-bloom': 'Best Value',
      'combo-terrace-potting-pro': 'Full Terrace',
    },
    giftEyebrow: 'Signature Gifting & Makeovers • Indore & Bulk',
    giftTitle: 'Go Beyond Pouches — Ready-Made Green Experiences',
    giftSubtitle:
      'Done-for-you setups and meaningful living gifts curated by Mali India. Share your space or guest count for a tailored quote on WhatsApp.',
    quoteCta: 'Get Custom Quote on WhatsApp',
    services: [
      {
        id: 'eco-gifting',
        tag: 'Housewarming & Weddings',
        title: 'Luxury Living Eco-Gift Hampers',
        desc: 'Memorable living gifts that last for years instead of boxes of sweets finished in two days. Ideal for Griha Pravesh, weddings, and festive return gifts.',
        points: [
          'Healthy curated indoor plants in aesthetic planters',
          'Branded care card & custom gift ribbon / message',
          'Single hampers or bulk event orders (Indore & nearby)',
        ],
        waMessage:
          'Namaste Mali India 🌿 I want a custom quote for Housewarming / Wedding Living Eco-Gift Hampers. Quantity / occasion: ',
      },
      {
        id: 'balcony-makeover',
        tag: 'Indore • Done For You',
        title: '1-Day Balcony Makeover Setup',
        desc: 'Stop juggling random nursery trips and messy soil bags. We design, pot, fertilize, and style your balcony so you walk into a finished green sanctuary.',
        points: [
          'Sun-matched plants tailored to your balcony light',
          'Matching planters + fluffy organic coco-vermicompost mix',
          'End-to-end planting & clean handover in Indore',
        ],
        waMessage:
          'Namaste Mali India 🌿 I want a custom quote for a 1-Day Balcony Makeover in Indore. Area & approximate balcony size: ',
      },
      {
        id: 'cafe-office',
        tag: 'Cafes, Offices & Studios',
        title: 'B2B Green Interior Styling',
        desc: 'Elevate your reception, café corners, or client lounge with low-maintenance statement greenery styled for your brand aesthetic.',
        points: [
          'Curated statement planters suited for AC / indoor light',
          'First-impression styling that photographs beautifully',
          'Tailored quotation based on floor count & space',
        ],
        waMessage:
          'Namaste Mali India 🌿 I want a custom quote for Cafe / Office / Studio plant styling in Indore. Business name & location: ',
      },
    ],
  },
  hi: {
    compareEyebrow: 'स्मार्ट बचत तुलना',
    compareTitle: 'सही कॉम्बो चुनें — असली MRP और डिलीवरी दोनों बचाएं',
    compareSubtitle:
      'अलग-अलग पैक खरीदने के बजाय साफ़-सुथरी बचत। ₹699+ ऑर्डर पर पूरे भारत में मुफ़्त डिलीवरी अपने आप लागू।',
    popularTag: '★ सबसे ज़्यादा स्मार्ट खरीदारों की पसंद',
    addBtn: 'किट जोड़ें',
    viewBtn: 'विवरण',
    freeShipTag: 'पैन-इंडिया मुफ़्त डिलीवरी शामिल',
    belowShipTag: `मुफ़्त डिलीवरी के लिए +₹${FREE_SHIPPING_THRESHOLD - 499} और जोड़ें`,
    tierLabels: {
      'combo-pest-ant-shield': 'त्वरित बचाव',
      'combo-gulab-gudhal-bloom': 'बेस्ट वैल्यू',
      'combo-terrace-potting-pro': 'पूरा छत बगीचा',
    },
    giftEyebrow: 'प्रीमियम गिफ्टिंग व मेकओवर • इंदौर व बल्क ऑर्डर',
    giftTitle: 'सिर्फ़ खाद नहीं — पूरा तैयार ग्रीन अनुभव',
    giftSubtitle:
      'शादी, गृह प्रवेश या बालकनी सजाने के लिए माली इंडिया का रेडी-मेड सेटअप। WhatsApp पर अपना कोटेशन पाएं।',
    quoteCta: 'WhatsApp पर कोटेशन लें',
    services: [
      {
        id: 'eco-gifting',
        tag: 'गृह प्रवेश व शादी',
        title: 'लग्ज़री इको-गिफ्ट हैंपर',
        desc: 'मिठाई का डिब्बा दो दिन में ख़त्म — पर सुंदर पौधे वाला गिफ्ट सालों तक आपका नाम याद दिलाता है। शादी व रिटर्न गिफ्ट के लिए परफेक्ट।',
        points: [
          'एस्थेटिक प्लांटर में स्वस्थ इनडोर पौधे',
          'ब्रांडेड केयर कार्ड और कस्टम रिबन / संदेश',
          'सिंगल हैंपर या बल्क इवेंट ऑर्डर (इंदौर व आसपास)',
        ],
        waMessage:
          'नमस्ते माली इंडिया 🌿 मुझे गृह प्रवेश / शादी के लिए इको-गिफ्ट हैंपर का कोटेशन चाहिए। संख्या व अवसर: ',
      },
      {
        id: 'balcony-makeover',
        tag: 'इंदौर • रेडी-मेड सेटअप',
        title: '1-डे बालकनी मेकओवर',
        desc: 'नर्सरी के चक्कर और मिट्टी की गंदगी छोड़ें। आपकी बालकनी की धूप के हिसाब से पौधे, गमले और ऑर्गेनिक मिक्स के साथ पूरा सेटअप।',
        points: [
          'धूप के अनुसार चुने गए टिकाऊ पौधे',
          'मैचिंग गमले व हल्का ऑर्गेनिक कोको-वर्मीकम्पोस्ट मिक्स',
          'इंदौर में पूरी प्लांटिंग व साफ़ हैंडओवर',
        ],
        waMessage:
          'नमस्ते माली इंडिया 🌿 मुझे इंदौर में 1-डे बालकनी मेकओवर का कोटेशन चाहिए। एरिया और बालकनी का साइज़: ',
      },
      {
        id: 'cafe-office',
        tag: 'कैफे, ऑफिस व स्टूडियो',
        title: 'B2B ग्रीन इंटीरियर स्टाइलिंग',
        desc: 'अपने रिसेप्शन, कैफे कॉर्नर या ऑफिस लाउंज को कम देखभाल वाले प्रीमियम पौधों से नया रूप दें।',
        points: [
          'AC और इनडोर रोशनी के लिए उपयुक्त पौधे',
          'फर्स्ट-इम्प्रेशन स्टाइलिंग जो ग्राहकों को पसंद आए',
          'जगह और साइज़ के अनुसार कस्टम कोटेशन',
        ],
        waMessage:
          'नमस्ते माली इंडिया 🌿 मुझे इंदौर में कैफे / ऑफिस प्लांट स्टाइलिंग का कोटेशन चाहिए। बिज़नेस का नाम व लोकेशन: ',
      },
    ],
  },
  hinglish: {
    compareEyebrow: 'Smart Value Comparison',
    compareTitle: 'Sahi Kit Chunein — Asli MRP Aur Delivery Dono Bachayein',
    compareSubtitle:
      'Alag-alag pouches lene se compare karke dekhein. Koi fake markup nahi — ₹699+ par All-India FREE Shipping automatically unlocked.',
    popularTag: '★ Smart Gardeners Ki #1 Choice',
    addBtn: 'Add Kit',
    viewBtn: 'Details',
    freeShipTag: 'All-India FREE Shipping Shamil',
    belowShipTag: `FREE Shipping ke liye +₹${FREE_SHIPPING_THRESHOLD - 499} aur add karein`,
    tierLabels: {
      'combo-pest-ant-shield': 'Quick Rescue',
      'combo-gulab-gudhal-bloom': 'Best Value',
      'combo-terrace-potting-pro': 'Full Terrace',
    },
    giftEyebrow: 'Luxury Gifting & Makeovers • Indore & Bulk',
    giftTitle: 'Sirf Khaad Nahi — Done-For-You Green Experience',
    giftSubtitle:
      'Housewarming, shaadi return gifts, ya poora ready balcony setup — WhatsApp par tailored quote paayein.',
    quoteCta: 'WhatsApp Par Quote Lein',
    services: [
      {
        id: 'eco-gifting',
        tag: 'Housewarming & Shaadi',
        title: 'Luxury Living Eco-Gift Hampers',
        desc: 'Mithai box 2 din me khatam — par stylish plant hamper saalon tak ghar me aapka naam yaad dilata hai. Griha Pravesh aur wedding return gifts ke liye best.',
        points: [
          'Aesthetic planters me curated healthy indoor plants',
          'Branded care card + custom gift ribbon / note',
          'Single hampers ya bulk event orders (Indore & nearby)',
        ],
        waMessage:
          'Namaste Mali India 🌿 Mujhe Housewarming / Shaadi Living Eco-Gift Hampers ka quote chahiye. Quantity / occasion: ',
      },
      {
        id: 'balcony-makeover',
        tag: 'Indore • Done For You',
        title: '1-Day Balcony Makeover Setup',
        desc: 'Alag-alag nursery jaane aur mitti ke mess se chhutti. Hum aapki balcony light ke hisab se plants, pots aur organic mix ke sath poora setup ready dete hain.',
        points: [
          'Balcony dhoop ke hisab se sun-matched plants',
          'Matching planters + fluffy coco-vermicompost mix',
          'Indore me end-to-end planting & clean handover',
        ],
        waMessage:
          'Namaste Mali India 🌿 Mujhe Indore me 1-Day Balcony Makeover ka quote chahiye. Area aur balcony size: ',
      },
      {
        id: 'cafe-office',
        tag: 'Cafes, Offices & Studios',
        title: 'B2B Green Interior Styling',
        desc: 'Reception, cafe corner ya office lounge ko low-care luxury greenery se upgrade karein — instant first impression.',
        points: [
          'AC / indoor light ke liye suited statement planters',
          'Photo-ready boutique styling',
          'Space size ke hisab se custom quotation',
        ],
        waMessage:
          'Namaste Mali India 🌿 Mujhe Indore me Cafe / Office / Studio plant styling ka quote chahiye. Business name & area: ',
      },
    ],
  },
};

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  'eco-gifting': <Gift className="h-5 w-5 text-[#DF9D26]" strokeWidth={1.6} />,
  'balcony-makeover': <SunMedium className="h-5 w-5 text-[#DF9D26]" strokeWidth={1.6} />,
  'cafe-office': <Building2 className="h-5 w-5 text-[#DF9D26]" strokeWidth={1.6} />,
};

export const SmartValueAndGifting: React.FC<SmartValueAndGiftingProps> = ({
  onQuickView,
  onAddToCart,
}) => {
  const { lang } = useLanguage();
  const c = COPY[lang];

  const compareCombos = COMPARE_IDS.map((id) => COMBO_PACKS.find((p) => p.id === id)).filter(
    (p): p is Product => Boolean(p)
  );

  return (
    <div className="space-y-8">
      {/* Smart 3-Tier Combo Anchor Comparison */}
      <section className="obsidian-panel rounded-3xl p-5 sm:p-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DF9D26]/35 bg-[#0C472D]/70 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#F3C25A]">
            <Sparkles className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.7} />
            <span>{c.compareEyebrow}</span>
          </span>
          <h2 className="mt-2.5 font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#F7F5EE]">
            {c.compareTitle}
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#B7C9BE]">
            {c.compareSubtitle}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:items-stretch">
          {compareCombos.map((combo) => {
            const view = localizeProduct(combo, lang);
            const isHero = Boolean(combo.isPopular);
            const savings =
              combo.compareAtPrice && combo.compareAtPrice > combo.price
                ? combo.compareAtPrice - combo.price
                : 0;
            const freeShip = combo.price >= FREE_SHIPPING_THRESHOLD;

            return (
              <div
                key={combo.id}
                className={`relative flex flex-col justify-between rounded-3xl border p-5 transition-colors ${
                  isHero
                    ? 'border-[#DF9D26] bg-[#0C472D] text-[#F7F5EE] shadow-[0_14px_34px_-20px_rgba(12,71,45,0.65)]'
                    : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#1C2621]'
                }`}
              >
                {isHero && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#0C472D]/20 bg-[#DF9D26] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1C2621] shadow-xs">
                    {c.popularTag}
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10.5px] font-semibold uppercase tracking-[0.14em] ${
                        isHero ? 'text-[#DF9D26]' : 'text-[#A84A2D]'
                      }`}
                    >
                      {c.tierLabels[combo.id] || view.badge}
                    </span>
                    {savings > 0 && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          isHero
                            ? 'bg-[#F7F5EE]/15 text-[#F7F5EE]'
                            : 'bg-[#DF9D26]/22 text-[#8A5A00]'
                        }`}
                      >
                        {lang === 'hi' ? `₹${savings} बचत` : `Save ${formatINR(savings)}`}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`mt-2 font-serif text-lg sm:text-xl font-semibold leading-snug ${
                      isHero ? 'text-[#F7F5EE]' : 'text-[#0C472D]'
                    }`}
                  >
                    {view.displayName}
                  </h3>

                  <div className="mt-3 flex flex-wrap items-baseline gap-2">
                    <span className="font-serif text-3xl font-semibold">
                      {formatINR(combo.price)}
                    </span>
                    {combo.compareAtPrice && (
                      <span
                        className={`text-sm line-through ${
                          isHero ? 'text-[#F7F5EE]/60' : 'text-[#4A5951]/70'
                        }`}
                      >
                        {formatINR(combo.compareAtPrice)}
                      </span>
                    )}
                    <span
                      className={`text-[11px] ${
                        isHero ? 'text-[#F7F5EE]/80' : 'text-[#4A5951]'
                      }`}
                    >
                      {view.unit}
                    </span>
                  </div>

                  <div
                    className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-medium ${
                      freeShip
                        ? isHero
                          ? 'bg-[#F7F5EE]/12 text-[#DF9D26]'
                          : 'bg-[#0C472D]/10 text-[#0C472D]'
                        : 'bg-[#DF9D26]/18 text-[#8A5A00]'
                    }`}
                  >
                    <Truck className="h-3 w-3 shrink-0" strokeWidth={1.6} />
                    <span>{freeShip ? c.freeShipTag : c.belowShipTag}</span>
                  </div>

                  <ul
                    className={`mt-4 space-y-1.5 text-[11.5px] leading-snug ${
                      isHero ? 'text-[#F7F5EE]/88' : 'text-[#4A5951]'
                    }`}
                  >
                    {view.ingredients
                      .filter(
                        (line) =>
                          !/^(total individual mrp|अलग-अलग कुल मूल्य|total mrp)/i.test(line.trim())
                      )
                      .slice(0, 4)
                      .map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <Check
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            isHero ? 'text-[#DF9D26]' : 'text-[#0C472D]'
                          }`}
                          strokeWidth={2}
                        />
                        <span>{line.split('—')[0].trim()}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onAddToCart(combo)}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors ${
                      isHero
                        ? 'bg-[#DF9D26] text-[#1C2621] hover:bg-[#eab03f]'
                        : 'bg-[#0C472D] text-[#F7F5EE] hover:bg-[#083521]'
                    }`}
                  >
                    <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.7} />
                    <span>
                      {c.addBtn} • {formatINR(combo.price)}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuickView(combo)}
                    className={`rounded-full border px-3.5 py-2.5 text-xs font-medium transition-colors ${
                      isHero
                        ? 'border-[#F7F5EE]/30 text-[#F7F5EE] hover:bg-[#F7F5EE]/10'
                        : 'border-[#DCD6C8] text-[#0C472D] hover:border-[#0C472D]'
                    }`}
                  >
                    {c.viewBtn}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Luxury Gifting, Balcony Makeover & B2B Styling (Custom Quote) */}
      <section className="rounded-3xl border border-[#DF9D26]/25 bg-gradient-to-br from-[#092C1D] via-[#062014] to-[#04150D] p-5 text-[#F7F5EE] sm:p-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DF9D26]/40 bg-[#DF9D26]/12 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#DF9D26]">
            <Gift className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>{c.giftEyebrow}</span>
          </span>
          <h2 className="mt-2.5 font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#F7F5EE]">
            {c.giftTitle}
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#F7F5EE]/80">
            {c.giftSubtitle}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {c.services.map((svc) => (
            <div
              key={svc.id}
              className="flex flex-col justify-between rounded-3xl border border-[#F7F5EE]/15 bg-[#F7F5EE]/6 p-5 backdrop-blur-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#DF9D26]/35 bg-[#DF9D26]/12">
                    {SERVICE_ICONS[svc.id]}
                  </div>
                  <span className="rounded-full bg-[#F7F5EE]/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-[#DF9D26]">
                    {svc.tag}
                  </span>
                </div>

                <h3 className="mt-3.5 font-serif text-xl font-semibold leading-snug text-[#F7F5EE]">
                  {svc.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F7F5EE]/78">{svc.desc}</p>

                <ul className="mt-4 space-y-1.5 text-[11.5px] text-[#F7F5EE]/88">
                  {svc.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DF9D26]"
                        strokeWidth={2}
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={buildWhatsAppLink(svc.waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#DF9D26]/70 bg-[#DF9D26] px-4 py-2.5 text-xs font-semibold text-[#1C2621] transition-colors hover:bg-[#eab03f]"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>{c.quoteCta}</span>
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
