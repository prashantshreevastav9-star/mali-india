import React from 'react';
import { Check, Video } from 'lucide-react';
import { BookingFlow } from '../components/BookingFlow';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/ui';
import type { PaymentConfig } from '../utils/api';

interface ConsultPageProps {
  initialIssue?: string;
  paymentConfig?: PaymentConfig;
}

export const ConsultPage: React.FC<ConsultPageProps> = ({
  initialIssue = '',
  paymentConfig,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].consult;

  return (
    <div className="py-6 sm:py-12">
      <div className="mx-auto max-w-6xl px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Context & Inclusions Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="obsidian-panel rounded-3xl p-6 sm:p-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DF9D26]/35 bg-[#0C472D]/70 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F3C25A]">
                <Video className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.6} />
                <span>{t.badge}</span>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <h1 className="font-serif text-3xl font-medium text-[#F7F5EE]">{t.title}</h1>
                <span className="font-serif text-3xl font-semibold text-[#F3C25A]">₹99</span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#DDE6E0]">{t.description}</p>

              <ul className="mt-5 space-y-3 border-t border-[#DF9D26]/20 pt-4 text-xs sm:text-sm text-[#DDE6E0]">
                {t.inclusions.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DF9D26]/20 text-[#DF9D26]">
                      <Check className="h-3 w-3" strokeWidth={2} />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {/* Conversational Ambassadors Preview Card */}
              <div className="mt-5 overflow-hidden rounded-2xl border border-[#DF9D26]/25 bg-[#04140D]">
                <img
                  src="/ambassadors/duo-consult.webp"
                  alt="Mali India Consultation Guides"
                  width={937}
                  height={1678}
                  loading="lazy"
                  decoding="async"
                  className="h-56 w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Right Interactive Booking Flow */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#DF9D26]/35 bg-[#FFFDF8] p-5 sm:p-8 text-[#1C2621]">
              <BookingFlow
                initialIssue={initialIssue}
                resetSignal={false}
                idPrefix="consult-page"
                paymentConfig={paymentConfig}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
