import React, { useState } from 'react';
import { Check, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/legal';
import { getLegalDocument } from '../i18n/contentHi';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/ui';
import type { AppRoute, LegalDocKey } from '../types';
import type { PublicSocialStats } from '../utils/api';
import { formatCompactCount, generateReferenceId } from '../utils/format';
import { buildContactWhatsApp } from '../utils/whatsapp';

const DOC_ROUTE_KEYS: { key: LegalDocKey; route: AppRoute }[] = [
  { key: 'about', route: '/about' },
  { key: 'contact', route: '/contact' },
  { key: 'privacy', route: '/privacy' },
  { key: 'terms', route: '/terms' },
  { key: 'refund-shipping', route: '/refund-shipping' },
];

interface LegalPageProps {
  docKey: LegalDocKey;
  socialStats?: PublicSocialStats;
  onNavigate: (route: AppRoute) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ docKey, socialStats, onNavigate }) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].legal;
  const policyLabels = UI_TEXT[lang].footer.policyLinks;
  const doc = getLegalDocument(docKey, lang);

  const [contactName, setContactName] = useState('');
  const [contactReach, setContactReach] = useState('');
  const [contactTopicIndex, setContactTopicIndex] = useState(0);
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactRef, setContactRef] = useState<string | null>(null);

  const selectedTopic = t.topics[contactTopicIndex] ?? t.topics[0];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactReach.trim() || !contactMessage.trim()) {
      setContactError(t.errMsg);
      return;
    }
    setContactError(null);
    setContactRef(generateReferenceId('MI-MSG'));
  };

  const contactWhatsAppUrl = buildContactWhatsApp({
    topic: selectedTopic,
    name: contactName.trim(),
    reach: contactReach.trim(),
    message: contactMessage.trim(),
    lang,
  });

  return (
    <div className="py-6 sm:py-12">
      <div className="mx-auto max-w-4xl px-3.5 sm:px-6 lg:px-8">
        {/* Multi-page Policy Switcher Pills */}
        <div className="mb-5 flex flex-wrap gap-2">
          {DOC_ROUTE_KEYS.map((tab) => {
            const active = tab.key === docKey;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onNavigate(tab.route)}
                className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                    : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#4A5951] hover:border-[#0C472D]'
                }`}
              >
                {policyLabels[tab.route]}
              </button>
            );
          })}
        </div>

        <article className="courtyard-card rounded-3xl p-6 sm:p-10">
          <div className="border-b border-[#DCD6C8] pb-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A84A2D]">
              {doc.lastUpdated}
            </span>
            <h1 className="mt-1.5 font-serif text-3xl font-medium text-[#0C472D] sm:text-4xl">
              {doc.title}
            </h1>
            <p className="mt-2 text-sm text-[#4A5951]">{doc.subtitle}</p>
          </div>

          {docKey === 'about' && (
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#DCD6C8] bg-[#EDEAE0]">
              <img
                src="./ambassadors/duo-courtyard.jpg"
                alt="Mali India Plant Clinic & @mali_india777 Ambassadors"
                loading="lazy"
                className="h-64 sm:h-80 w-full object-cover object-top"
              />
            </div>
          )}

          <div className="mt-6 space-y-6">
            {doc.sections.map((section) => (
              <section key={section.heading} className="space-y-2.5">
                <h2 className="font-serif text-xl font-semibold text-[#0C472D] sm:text-2xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-sm leading-relaxed text-[#4A5951]">
                    {socialStats
                      ? p.replace(/72\.7K\+/g, formatCompactCount(socialStats.followersCount))
                      : p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-2 space-y-2 rounded-2xl border border-[#DCD6C8] bg-[#F7F5EE] p-4 text-xs sm:text-sm text-[#1C2621]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DF9D26]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Interactive Contact Us Enquiry Form */}
          {docKey === 'contact' && (
            <div className="mt-8 rounded-2xl border border-[#DCD6C8] bg-[#F7F5EE] p-5 sm:p-6">
              <h2 className="font-serif text-2xl font-semibold text-[#0C472D]">
                {t.sendMsgTitle}
              </h2>

              {!contactRef ? (
                <form onSubmit={handleContactSubmit} className="mt-4 space-y-3.5">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="lp-name" className="block text-xs font-medium text-[#1C2621]">
                        {t.nameLabel}
                      </label>
                      <input
                        id="lp-name"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder={t.namePlaceholder}
                        className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="lp-reach" className="block text-xs font-medium text-[#1C2621]">
                        {t.reachLabel}
                      </label>
                      <input
                        id="lp-reach"
                        type="text"
                        value={contactReach}
                        onChange={(e) => setContactReach(e.target.value)}
                        placeholder={t.reachPlaceholder}
                        className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="lp-topic" className="block text-xs font-medium text-[#1C2621]">
                      {t.topicLabel}
                    </label>
                    <select
                      id="lp-topic"
                      value={contactTopicIndex}
                      onChange={(e) => setContactTopicIndex(Number(e.target.value))}
                      className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
                    >
                      {t.topics.map((topic, idx) => (
                        <option key={topic} value={idx}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="lp-msg" className="block text-xs font-medium text-[#1C2621]">
                      {t.msgLabel}
                    </label>
                    <textarea
                      id="lp-msg"
                      rows={3}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder={t.msgPlaceholder}
                      className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
                    />
                  </div>

                  {contactError && (
                    <p className="text-xs font-medium text-[#8E1B24]">{contactError}</p>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="rounded-full bg-[#0C472D] px-6 py-2.5 text-xs font-semibold text-[#F7F5EE] hover:bg-[#083521]"
                    >
                      {t.submitBtn}
                    </button>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0C472D] hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>{BUSINESS_INFO.email}</span>
                    </a>
                  </div>
                </form>
              ) : (
                <div className="mt-4 space-y-3 rounded-xl border border-[#0C472D]/20 bg-[#EDEAE0]/50 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#0C472D]">
                    <Check className="h-4 w-4 text-[#DF9D26]" strokeWidth={2} />
                    <span>
                      {t.loggedPrefix} ({contactRef})
                    </span>
                  </div>
                  <p className="text-xs text-[#4A5951]">
                    {t.loggedNote} {contactName}. {t.loggedHours} {BUSINESS_INFO.hours}.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={contactWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0C472D] px-4 py-2 text-xs font-medium text-[#F7F5EE]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.5} />
                      <span>{t.openWa}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setContactRef(null);
                        setContactMessage('');
                      }}
                      className="rounded-full border border-[#DCD6C8] px-4 py-2 text-xs font-medium"
                    >
                      {t.anotherMsg}
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-4 border-t border-[#DCD6C8] pt-4 text-xs text-[#4A5951]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.5} />
                  {lang === 'hi' ? 'विजय नगर, इंदौर (मध्य प्रदेश)' : 'Vijay Nagar, Indore (MP)'}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.5} />
                  {BUSINESS_INFO.phoneDisplay}
                </span>
              </div>
            </div>
          )}
        </article>
      </div>
    </div>
  );
};
