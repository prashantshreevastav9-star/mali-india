import React from 'react';
import { QrCode } from 'lucide-react';
import { useLanguage, type Language } from '../i18n/LanguageContext';

export type UpiAppOption = 'GPay' | 'PhonePe' | 'Paytm' | 'Any UPI';

const UPI_APPS: UpiAppOption[] = ['GPay', 'PhonePe', 'Paytm', 'Any UPI'];

const COPY: Record<
  Language,
  {
    title: string;
    sub: string;
    utrPlaceholder: string;
  }
> = {
  en: {
    title: 'Preferred UPI App (Optional)',
    sub: 'Pick your UPI app & optionally enter UTR if already paid — or get our instant QR link on WhatsApp.',
    utrPlaceholder: 'Optional 12-digit UPI UTR / Ref no.',
  },
  hi: {
    title: 'पसंदीदा UPI ऐप (वैकल्पिक)',
    sub: 'अपना UPI ऐप चुनें (भुगतान होने पर UTR भरें — या WhatsApp पर तुरंत QR लिंक पाएं)।',
    utrPlaceholder: 'वैकल्पिक 12-अंकीय UPI UTR / Ref नंबर',
  },
  hinglish: {
    title: 'Apna UPI App Chunein (Optional)',
    sub: 'Preferred UPI app select karein (pay karne par UTR daalein — ya WhatsApp par direct QR link paayein).',
    utrPlaceholder: 'Optional 12-digit UPI UTR / Ref no.',
  },
};

interface UpiPreferenceBoxProps {
  selectedApp: UpiAppOption;
  onSelectApp: (app: UpiAppOption) => void;
  utr: string;
  onChangeUtr: (val: string) => void;
}

export const UpiPreferenceBox: React.FC<UpiPreferenceBoxProps> = ({
  selectedApp,
  onSelectApp,
  utr,
  onChangeUtr,
}) => {
  const { lang } = useLanguage();
  const c = COPY[lang];

  return (
    <div className="rounded-2xl border border-[#DF9D26]/45 bg-[#FFFDF8] p-3.5 text-xs">
      <div className="flex items-center gap-1.5 font-semibold text-[#0C472D]">
        <QrCode className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.7} />
        <span>{c.title}</span>
      </div>
      <p className="mt-1 text-[11px] leading-relaxed text-[#4A5951]">{c.sub}</p>

      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {UPI_APPS.map((app) => {
          const active = selectedApp === app;
          return (
            <button
              key={app}
              type="button"
              onClick={() => onSelectApp(app)}
              className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                active
                  ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                  : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#1C2621] hover:border-[#0C472D]'
              }`}
            >
              {app}
            </button>
          );
        })}
      </div>

      <input
        type="text"
        maxLength={32}
        value={utr}
        onChange={(e) => onChangeUtr(e.target.value)}
        placeholder={c.utrPlaceholder}
        aria-label={c.utrPlaceholder}
        className="mt-2.5 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs text-[#1C2621] placeholder:text-[#4A5951]/65 focus:border-[#0C472D] focus:outline-none"
      />
    </div>
  );
};
