import React, { useEffect, useState } from 'react';
import { Check, Home, Loader2, MapPin, MessageCircle, Sprout } from 'lucide-react';
import { DpdpConsentCheckbox, DPDP_CONSENT_ERROR } from '../components/DpdpConsentCheckbox';
import { getIndoreServiceAreas } from '../i18n/contentHi';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/ui';
import { createIndoreEnquiryApi, prefetchFormToken } from '../utils/api';
import { isValidIndianMobile, isValidPersonName } from '../utils/validation';
import { buildIndoreVisitWhatsApp } from '../utils/whatsapp';

const GARDEN_SIZES = ['Balcony', 'Terrace', 'Lawn'] as const;

export const IndoreCarePage: React.FC = () => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].indore;
  const areas = getIndoreServiceAreas(lang);

  const [areaIndex, setAreaIndex] = useState(0);
  const [gardenSize, setGardenSize] = useState<string>('Balcony');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [botTrap, setBotTrap] = useState('');
  const [dpdpConsent, setDpdpConsent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [serverSaved, setServerSaved] = useState(false);
  const [networkFallbackWa, setNetworkFallbackWa] = useState<string | null>(null);

  useEffect(() => {
    void prefetchFormToken();
  }, []);

  const selectedArea = areas[areaIndex] ?? areas[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!isValidPersonName(name) || !isValidIndianMobile(phone)) {
      setErrorMsg(t.errMsg);
      return;
    }
    if (!dpdpConsent) {
      setErrorMsg(DPDP_CONSENT_ERROR[lang]);
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);
    setNetworkFallbackWa(null);
    const res = await createIndoreEnquiryApi({
      name: name.trim(),
      phone: phone.trim(),
      area: selectedArea,
      gardenSize: t.spaces[gardenSize] ?? gardenSize,
      notes: notes.trim(),
      _hp: botTrap || undefined,
    });
    setSubmitting(false);

    if (res.ok && res.data) {
      setSubmittedRef(res.data.enquiry.enquiryId);
      setServerSaved(res.data.serverSaved);
      return;
    }

    if (res.unavailable) {
      setNetworkFallbackWa(
        buildIndoreVisitWhatsApp({
          enquiryId: 'WA-INDORE',
          name: name.trim(),
          phone: phone.trim(),
          area: selectedArea,
          gardenSize: t.spaces[gardenSize] ?? gardenSize,
          notes: notes.trim(),
          lang,
        })
      );
      setErrorMsg(
        lang === 'hi'
          ? 'नेटवर्क समस्या के कारण अनुरोध सेव नहीं हुआ। कृपया पुनः प्रयास करें या सीधे WhatsApp पर भेजें।'
          : lang === 'hinglish'
            ? 'Network issue ke karan enquiry save nahi ho payi. Retry karein ya direct WhatsApp par bhejein.'
            : 'Network issue prevented saving your request. Please retry or send it directly on WhatsApp.'
      );
      return;
    }

    setErrorMsg(res.error || t.errMsg);
  };

  const whatsappUrl = buildIndoreVisitWhatsApp({
    enquiryId: submittedRef ?? undefined,
    name: name.trim(),
    phone: phone.trim(),
    area: selectedArea,
    gardenSize: t.spaces[gardenSize] ?? gardenSize,
    notes: notes.trim(),
    lang,
  });

  return (
    <div className="py-6 sm:py-12">
      <div className="mx-auto max-w-6xl px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Service Overview */}
          <div className="lg:col-span-6 space-y-5">
            <div className="courtyard-card rounded-3xl p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D14918]/30 bg-[#F3EBDD] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#D14918]">
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>{t.badge}</span>
              </div>

              <h1 className="mt-3 font-serif text-3xl font-medium text-[#013230] sm:text-4xl">
                {t.title}
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-[#405651]">{t.desc}</p>

              <ul className="mt-5 space-y-3 border-t border-[#D3C5AF] pt-4 text-xs sm:text-sm text-[#0D1B18]">
                {t.bullets.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DF9D26]/25 text-[#013230]">
                      <Check className="h-3 w-3" strokeWidth={2} />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl border border-[#D3C5AF] bg-[#F3EBDD] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#013230]">
                  {t.areasTitle}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {areas.map((loc) => (
                    <span
                      key={loc}
                      className="rounded-full border border-[#D3C5AF] bg-[#E9DEC9]/60 px-2.5 py-0.5 text-[11px] text-[#405651]"
                    >
                      {loc}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 overflow-hidden rounded-2xl border border-[#D3C5AF] bg-[#F3EBDD]">
                <img
                  src="/ambassadors/duo-courtyard.jpg"
                  alt="Mali India Indore Garden Care Team"
                  loading="lazy"
                  className="h-48 w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Right Enquiry Form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[#D3C5AF] bg-[#FFFDF8] p-5 sm:p-8">
              {!submittedRef ? (
                <form onSubmit={handleSubmit} className="space-y-5">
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
                  <div className="flex items-center gap-2">
                    <Sprout className="h-5 w-5 text-[#013230]" strokeWidth={1.5} />
                    <h2 className="font-serif text-2xl font-semibold text-[#013230]">
                      {t.formTitle}
                    </h2>
                  </div>

                  <div>
                    <label
                      htmlFor="indore-page-area"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#013230]"
                    >
                      {t.localityLabel}
                    </label>
                    <select
                      id="indore-page-area"
                      value={areaIndex}
                      onChange={(e) => setAreaIndex(Number(e.target.value))}
                      className="mt-2 w-full rounded-xl border border-[#D3C5AF] bg-[#F3EBDD] px-3.5 py-2.5 text-sm focus:border-[#013230] focus:outline-none"
                    >
                      {areas.map((loc, idx) => (
                        <option key={loc} value={idx}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#013230]">
                      {t.spaceLabel}
                    </label>
                    <div className="mt-2 grid grid-cols-3 gap-2.5">
                      {GARDEN_SIZES.map((size) => {
                        const active = gardenSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setGardenSize(size)}
                            className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors ${
                              active
                                ? 'border-[#013230] bg-[#013230] text-[#F3EBDD]'
                                : 'border-[#D3C5AF] bg-[#E9DEC9]/50 text-[#0D1B18]'
                            }`}
                          >
                            <Home className="h-3.5 w-3.5" strokeWidth={1.5} />
                            <span>{t.spaces[size]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ind-name" className="block text-xs font-medium text-[#0D1B18]">
                        {t.nameLabel}
                      </label>
                      <input
                        id="ind-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.namePlaceholder}
                        className="mt-1 w-full rounded-xl border border-[#D3C5AF] bg-[#F3EBDD] px-3.5 py-2.5 text-sm focus:border-[#013230] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="ind-phone" className="block text-xs font-medium text-[#0D1B18]">
                        {t.phoneLabel}
                      </label>
                      <input
                        id="ind-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.phonePlaceholder}
                        className="mt-1 w-full rounded-xl border border-[#D3C5AF] bg-[#F3EBDD] px-3.5 py-2.5 text-sm focus:border-[#013230] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ind-notes" className="block text-xs font-medium text-[#0D1B18]">
                      {t.notesLabel}
                    </label>
                    <textarea
                      id="ind-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.notesPlaceholder}
                      className="mt-1 w-full rounded-xl border border-[#D3C5AF] bg-[#F3EBDD] px-3.5 py-2.5 text-sm focus:border-[#013230] focus:outline-none"
                    />
                  </div>

                  <DpdpConsentCheckbox
                    id="indore-dpdp-consent"
                    checked={dpdpConsent}
                    onChange={(v) => {
                      setDpdpConsent(v);
                      if (v && errorMsg === DPDP_CONSENT_ERROR[lang]) setErrorMsg(null);
                    }}
                    lang={lang}
                    purpose="enquiry"
                  />

                  {errorMsg && (
                    <div className="space-y-2 rounded-xl border border-[#8E1B24]/30 bg-[#8E1B24]/10 px-3.5 py-2.5 text-xs font-medium text-[#8E1B24]">
                      <p>{errorMsg}</p>
                      {networkFallbackWa && (
                        <a
                          href={networkFallbackWa}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#013230] px-4 py-2 text-[11px] font-semibold text-[#F3EBDD]"
                        >
                          <MessageCircle className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.5} />
                          <span>{t.confirmWaBtn}</span>
                        </a>
                      )}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#013230] px-6 py-3.5 text-sm font-semibold text-[#F3EBDD] hover:bg-[#002220] disabled:opacity-60"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin text-[#DF9D26]" />}
                    <span>{t.submitBtn}</span>
                  </button>
                </form>
              ) : (
                <div className="space-y-5 py-6 text-center">
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#013230] text-[#DF9D26]">
                    <Check className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <div>
                    <span className="rounded-full bg-[#E9DEC9] px-3 py-1 text-[11px] font-semibold text-[#013230]">
                      {t.refPrefix} {submittedRef}
                    </span>
                    {serverSaved && (
                      <p className="mt-1.5 text-[11px] font-medium text-[#013230]">
                        ✓ Saved in Mali India Indore Register
                      </p>
                    )}
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-[#013230]">
                      {t.successTitle}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#405651]">
                      {t.successDescPrefix} <strong>{selectedArea}</strong> (
                      {t.spaces[gardenSize]}) {t.successDescSuffix}
                    </p>
                  </div>
                  <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#013230] px-6 py-3 text-xs font-semibold text-[#F3EBDD]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
                      <span>{t.confirmWaBtn}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="rounded-full border border-[#D3C5AF] px-6 py-3 text-xs font-medium text-[#0D1B18]"
                    >
                      {t.anotherBtn}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
