import React from 'react';
import type { Language } from '../i18n/LanguageContext';

export type DpdpConsentPurpose = 'order' | 'booking' | 'enquiry' | 'review' | 'contact';

interface DpdpConsentCheckboxProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  lang: Language;
  purpose: DpdpConsentPurpose;
}

export const DPDP_CONSENT_ERROR: Record<Language, string> = {
  en: 'Please tick the Privacy & Consent box (18+ / guardian supervision) before submitting.',
  hi: 'कृपया आगे बढ़ने से पहले गोपनीयता व सहमति बॉक्स (18+ / अभिभावक अनुमति) पर टिक करें।',
  hinglish: 'Aage badhne se pehle kripya Privacy & Consent box (18+ / guardian permission) par tick karein.',
};

const PURPOSE_COPY: Record<
  Language,
  Record<DpdpConsentPurpose, string>
> = {
  en: {
    order: 'process my order, share delivery details with courier partners, and send order updates.',
    booking: 'schedule my ₹99 plant consultation and coordinate on WhatsApp/call.',
    enquiry: 'contact me regarding my Indore Home Mali visit / garden enquiry.',
    review: 'publish my submitted review publicly (my phone/order ref stays private).',
    contact: 'respond to my support message or grievance request.',
  },
  hi: {
    order: 'मेरा ऑर्डर पूरा करने, कूरियर पार्टनर से डिलीवरी विवरण साझा करने व ऑर्डर अपडेट भेजने हेतु।',
    booking: 'मेरी ₹99 प्लांट जांच शेड्यूल करने और व्हाट्सएप/कॉल द्वारा संपर्क करने हेतु।',
    enquiry: 'इंदौर होम माली विजिट / बगीचा पूछताछ के लिए मुझसे संपर्क करने हेतु।',
    review: 'मेरा रिव्यू वेबसाइट पर दिखाने हेतु (फोन नंबर व ऑर्डर आईडी गुप्त रहेंगे)।',
    contact: 'मेरे संदेश या शिकायत का उत्तर देने हेतु।',
  },
  hinglish: {
    order: 'mera order complete karne, courier partner se delivery details share karne aur order updates bhejne ke liye.',
    booking: 'meri ₹99 plant consultation schedule karne aur WhatsApp/call par connect karne ke liye.',
    enquiry: 'Indore Home Mali visit / garden enquiry ke liye mujhse sampark karne ke liye.',
    review: 'mera review website par dikhane ke liye (phone number aur order ID private rahenge).',
    contact: 'mere message ya grievance ka jawab dene ke liye.',
  },
};

export const DpdpConsentCheckbox: React.FC<DpdpConsentCheckboxProps> = ({
  id,
  checked,
  onChange,
  lang,
  purpose,
}) => {
  const prefix =
    lang === 'hi'
      ? 'मैं 18+ हूँ (या अभिभावक की सहमति से हूँ) और माली इंडिया को यह जानकारी उपयोग करने की स्पष्ट अनुमति देता/देती हूँ:'
      : lang === 'hinglish'
        ? 'Main 18+ hoon (ya guardian permission se hoon) aur Mali India ko yeh details use karne ki consent deta/deti hoon:'
        : 'I confirm I am 18+ (or using with parent/guardian consent) and agree to Mali India using these details strictly to';

  const withdrawHint =
    lang === 'hi'
      ? 'आप कभी भी संपर्क पेज से सहमति वापस ले सकते हैं।'
      : lang === 'hinglish'
        ? 'Aap kabhi bhi consent withdraw kar sakte hain.'
        : 'You can withdraw consent anytime.';

  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-start gap-2.5 rounded-2xl border border-[#D3C5AF] bg-[#F3EBDD] px-3.5 py-2.5 text-[11.5px] leading-relaxed text-[#405651] hover:border-[#013230]/45"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 shrink-0 rounded border-[#013230]/40 accent-[#013230]"
      />
      <span>
        {prefix}{' '}
        <strong className="font-medium text-[#0D1B18]">{PURPOSE_COPY[lang][purpose]}</strong>{' '}
        <a
          href="/privacy"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#013230] underline"
        >
          {lang === 'hi' ? 'गोपनीयता नीति' : 'Privacy Policy'}
        </a>
        {' & '}
        <a
          href="/terms"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#013230] underline"
        >
          {lang === 'hi' ? 'शर्तें' : 'Terms'}
        </a>
        . <span className="text-[10.5px] opacity-80">{withdrawHint}</span>
      </span>
    </label>
  );
};
