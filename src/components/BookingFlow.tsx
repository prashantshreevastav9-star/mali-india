import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  CreditCard,
  Loader2,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/ui';
import {
  createBookingApi,
  DEFAULT_PAYMENT_CONFIG,
  fetchBookedSlotsApi,
  prefetchFormToken,
  type PaymentConfig,
} from '../utils/api';
import { getNextSevenDays, isSlotPassedForDate, TIME_SLOTS } from '../utils/dates';
import {
  isValidIndianMobile,
  isValidPersonName,
  validateUpiUtrInput,
} from '../utils/validation';
import { buildConsultationWhatsApp } from '../utils/whatsapp';
import {
  BOOKING_DRAFT_KEY,
  clearFormDraft,
  readFormDraft,
  writeFormDraft,
} from '../utils/shippingPrefs';
import { UpiGatewayLiveCard } from './UpiGatewayLiveCard';
import { DpdpConsentCheckbox, DPDP_CONSENT_ERROR } from './DpdpConsentCheckbox';
import { UpiPreferenceBox, type UpiAppOption } from './UpiPreferenceBox';

const LATEST_BOOKING_KEY = 'mali_india_latest_booking_v1';
const RECEIPT_TTL_MS = 24 * 60 * 60 * 1000;

interface SavedBookingReceipt {
  bookingId: string;
  phone?: string;
  upiUtr?: string;
  createdAt?: string;
  dateLabel: string;
  timeSlot: string;
  whatsappUrl: string;
  serverSaved: boolean;
  alreadyBooked?: boolean;
  savedAt: number;
}

function loadSavedBookingReceipt(): SavedBookingReceipt | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(LATEST_BOOKING_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedBookingReceipt;
    if (!parsed?.bookingId || Date.now() - Number(parsed.savedAt || 0) > RECEIPT_TTL_MS) {
      window.localStorage.removeItem(LATEST_BOOKING_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function persistBookingReceipt(receipt: SavedBookingReceipt | null) {
  if (typeof window === 'undefined') return;
  try {
    if (!receipt) {
      window.localStorage.removeItem(LATEST_BOOKING_KEY);
    } else {
      window.localStorage.setItem(LATEST_BOOKING_KEY, JSON.stringify(receipt));
    }
  } catch {
    // Ignore storage quota errors
  }
}

const SLOT_STATUS_COPY: Record<
  Language,
  {
    booked: string;
    passed: string;
    allBooked: string;
    savedCloud: string;
    whatsappPending: string;
    alreadyBooked: string;
    bookAnother: string;
  }
> = {
  en: {
    booked: 'Slot Full',
    passed: 'Time Passed',
    allBooked: 'No upcoming slots left on this date. Please pick Tomorrow or another date.',
    savedCloud: 'Slot confirmed in Mali India booking register',
    whatsappPending: 'WhatsApp message opened — please complete slot booking on WhatsApp if network dropped.',
    alreadyBooked: 'Your existing confirmed booking for this slot was found and restored.',
    bookAnother: 'Book Another Consultation',
  },
  hi: {
    booked: 'स्लॉट भरा',
    passed: 'समय समाप्त',
    allBooked: 'इस तारीख के सभी स्लॉट समाप्त हो चुके हैं। कृपया कल या दूसरी तारीख चुनें।',
    savedCloud: 'माली इंडिया बुकिंग सिस्टम में स्लॉट सुरक्षित हो गया है',
    whatsappPending: 'WhatsApp चैट खुल गई है — नेटवर्क समस्या हो तो WhatsApp पर ही स्लॉट कन्फर्म करें।',
    alreadyBooked: 'इस स्लॉट के लिए आपकी बुकिंग पहले से दर्ज है।',
    bookAnother: 'एक और कॉल बुक करें',
  },
  hinglish: {
    booked: 'Slot Full',
    passed: 'Time Passed',
    allBooked: 'Is date par aage ke slots full ya over ho chuke hain. Kripya Kal ya dusri date chunein.',
    savedCloud: 'Mali India booking system me slot save ho gaya hai',
    whatsappPending: 'WhatsApp open ho gaya hai — network slow ho to WhatsApp par hi slot confirm kar lein.',
    alreadyBooked: 'Is slot ke liye aapki booking pehle se confirm hai.',
    bookAnother: 'Ek Aur Consultation Book Karein',
  },
};

interface BookingFlowProps {
  initialIssue?: string;
  resetSignal?: boolean;
  idPrefix?: string;
  closeLabel?: string;
  paymentConfig?: PaymentConfig;
  onClose?: () => void;
}

export const BookingFlow: React.FC<BookingFlowProps> = ({
  initialIssue = '',
  resetSignal = false,
  idPrefix = 'bf',
  closeLabel,
  paymentConfig = DEFAULT_PAYMENT_CONFIG,
  onClose,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].consult;
  const copy = SLOT_STATUS_COPY[lang];
  const days = useMemo(() => getNextSevenDays(lang), [lang]);

interface BookingDraft {
  selectedCategories: string[];
  name: string;
  city: string;
  phone: string;
  issueNotes: string;
  upiApp: UpiAppOption;
}

  const initialReceipt = useMemo(() => {
    if (initialIssue.trim()) return null;
    return loadSavedBookingReceipt();
  }, [initialIssue]);
  const initialDraft = useMemo(() => readFormDraft<BookingDraft>(BOOKING_DRAFT_KEY), []);

  const initialDayObj = useMemo(
    () =>
      days.find((d) => TIME_SLOTS.some((slot) => !isSlotPassedForDate(d.iso, slot))) ??
      days[0],
    [days]
  );

  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    Array.isArray(initialDraft.selectedCategories) && initialDraft.selectedCategories.length > 0
      ? initialDraft.selectedCategories
      : ['Indoor']
  );
  const [selectedDayIso, setSelectedDayIso] = useState<string>(initialDayObj?.iso ?? '');
  const [selectedSlot, setSelectedSlot] = useState<string>(() => {
    const dayIso = initialDayObj?.iso ?? '';
    return TIME_SLOTS.find((slot) => !isSlotPassedForDate(dayIso, slot)) ?? TIME_SLOTS[0];
  });
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [name, setName] = useState(initialDraft.name ?? '');
  const [city, setCity] = useState(initialDraft.city ?? '');
  const [phone, setPhone] = useState(initialDraft.phone ?? '');
  const [issueNotes, setIssueNotes] = useState(initialIssue || initialDraft.issueNotes || '');
  const [upiApp, setUpiApp] = useState<UpiAppOption>(initialDraft.upiApp ?? 'PhonePe');
  const [upiUtr, setUpiUtr] = useState('');
  const [botTrap, setBotTrap] = useState('');
  const [dpdpConsent, setDpdpConsent] = useState(false);
  const [step, setStep] = useState<'form' | 'summary' | 'confirmed'>(
    initialReceipt ? 'confirmed' : 'form'
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedReceipt, setConfirmedReceipt] = useState<SavedBookingReceipt | null>(
    initialReceipt
  );
  const submittedOnceRef = useRef(Boolean(initialReceipt));

  useEffect(() => {
    if (initialIssue.trim()) {
      setIssueNotes(initialIssue);
      setStep('form');
      setErrorMsg(null);
      submittedOnceRef.current = false;
      return;
    }

    if (resetSignal) {
      const saved = loadSavedBookingReceipt();
      if (saved) {
        setConfirmedReceipt(saved);
        setStep('confirmed');
        submittedOnceRef.current = true;
      } else {
        setStep('form');
        submittedOnceRef.current = false;
      }
      setErrorMsg(null);
    }
  }, [resetSignal, initialIssue]);

  useEffect(() => {
    if (!selectedDayIso) return;
    let cancelled = false;
    setLoadingSlots(true);

    fetchBookedSlotsApi(selectedDayIso)
      .then((res) => {
        if (cancelled) return;
        const taken = res.ok && res.data ? res.data.bookedSlots : [];
        setBookedSlots(taken);
        setSelectedSlot((prev) => {
          const prevBlocked =
            taken.includes(prev) || isSlotPassedForDate(selectedDayIso, prev);
          if (!prevBlocked) return prev;
          const free = TIME_SLOTS.find(
            (s) => !taken.includes(s) && !isSlotPassedForDate(selectedDayIso, s)
          );
          return free ?? prev;
        });
      })
      .finally(() => {
        if (!cancelled) setLoadingSlots(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedDayIso, step]);

  useEffect(() => {
    if (step === 'confirmed' || confirmedReceipt) return;
    writeFormDraft(BOOKING_DRAFT_KEY, {
      selectedCategories,
      name,
      city,
      phone,
      issueNotes,
      upiApp,
    });
  }, [step, confirmedReceipt, selectedCategories, name, city, phone, issueNotes, upiApp]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
  };

  const selectedDayObj = days.find((d) => d.iso === selectedDayIso) ?? days[0];
  const allDayBooked = TIME_SLOTS.every(
    (s) => bookedSlots.includes(s) || isSlotPassedForDate(selectedDayIso, s)
  );

  const makeWhatsappUrl = (bookingId?: string) =>
    buildConsultationWhatsApp({
      bookingId,
      name: name.trim(),
      city: city.trim(),
      phone: phone.trim(),
      categories: selectedCategories,
      dateLabel: selectedDayObj?.fullLabel ?? 'Next available day',
      timeSlot: t.timeSlots[selectedSlot] ?? selectedSlot,
      issueNotes: issueNotes.trim(),
      upiApp,
      lang,
    });

  const whatsappConfirmUrl = makeWhatsappUrl();

  const handleProceedToSummary = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCategories.length === 0) {
      setErrorMsg(t.errCategory);
      return;
    }
    if (allDayBooked || bookedSlots.includes(selectedSlot) || isSlotPassedForDate(selectedDayIso, selectedSlot)) {
      setErrorMsg(copy.allBooked);
      return;
    }
    if (!isValidPersonName(name) || !isValidPersonName(city)) {
      setErrorMsg(t.errNameCity);
      return;
    }
    if (!isValidIndianMobile(phone)) {
      setErrorMsg(t.errPhone);
      return;
    }
    const utrCheck = validateUpiUtrInput(upiUtr);
    if (!utrCheck.valid) {
      setErrorMsg(utrCheck.reason || 'Please enter a valid 12-digit UPI UTR reference.');
      return;
    }
    if (!dpdpConsent) {
      setErrorMsg(DPDP_CONSENT_ERROR[lang]);
      return;
    }
    setErrorMsg(null);
    void prefetchFormToken();
    submittedOnceRef.current = false;
    setStep('summary');
  };

  const buildPayload = () => {
    const utrCheck = validateUpiUtrInput(upiUtr);
    return {
      name: name.trim(),
      city: city.trim(),
      phone: phone.trim(),
      categories: selectedCategories,
      bookingDate: selectedDayObj?.iso ?? selectedDayIso,
      dateLabel: selectedDayObj?.fullLabel ?? 'Next available day',
      timeSlot: selectedSlot,
      issueNotes: issueNotes.trim(),
      upiApp,
      upiUtr: utrCheck.normalized ?? undefined,
      _hp: botTrap || undefined,
    };
  };

  const finalizeReceipt = (
    bookingId: string,
    serverSaved: boolean,
    alreadyBooked = false,
    createdAt?: string
  ) => {
    const cleanPhone = phone.replace(/\D/g, '').slice(-10);
    const cleanUtr = validateUpiUtrInput(upiUtr).normalized ?? undefined;
    const receipt: SavedBookingReceipt = {
      bookingId,
      phone: cleanPhone || undefined,
      upiUtr: cleanUtr,
      createdAt,
      dateLabel: selectedDayObj?.fullLabel ?? 'Next available day',
      timeSlot: t.timeSlots[selectedSlot] ?? selectedSlot,
      whatsappUrl: makeWhatsappUrl(serverSaved ? bookingId : undefined),
      serverSaved,
      alreadyBooked,
      savedAt: Date.now(),
    };
    if (serverSaved) {
      persistBookingReceipt(receipt);
      clearFormDraft(BOOKING_DRAFT_KEY);
    }
    setConfirmedReceipt(receipt);
    setStep('confirmed');
  };

  const handleConfirmReserve = async () => {
    if (submitting) return;
    setSubmitting(true);
    setErrorMsg(null);

    const res = await createBookingApi(buildPayload());
    setSubmitting(false);

    if (res.ok && res.data) {
      submittedOnceRef.current = true;
      finalizeReceipt(
        res.data.booking.bookingId,
        res.data.serverSaved,
        Boolean(res.data.alreadyBooked),
        res.data.booking.createdAt
      );
      return;
    }

    if (res.unavailable) {
      setErrorMsg(
        lang === 'hi'
          ? 'नेटवर्क समस्या के कारण स्लॉट सर्वर पर सेव नहीं हुआ। कृपया पुनः प्रयास करें या बगल के WhatsApp बटन से सीधे बुक करें।'
          : lang === 'hinglish'
            ? 'Network issue ke karan booking server par save nahi hui. Dubara try karein ya seedha WhatsApp button se slot book karein.'
            : 'Network issue prevented saving your booking to our register. Please retry or use the WhatsApp button next to it.'
      );
      return;
    }

    if (res.code === 'SLOT_TAKEN') {
      setErrorMsg(res.error || copy.allBooked);
      setBookedSlots((prev) => (prev.includes(selectedSlot) ? prev : [...prev, selectedSlot]));
      setStep('form');
      return;
    }

    setErrorMsg(res.error || 'Could not confirm booking.');
  };

  const handleWhatsAppDirectClick = () => {
    if (submittedOnceRef.current) return;
    submittedOnceRef.current = true;

    finalizeReceipt('WHATSAPP-SENT', false);

    void createBookingApi(buildPayload(), true).then((res) => {
      if (res.ok && res.data) {
        finalizeReceipt(
          res.data.booking.bookingId,
          res.data.serverSaved,
          Boolean(res.data.alreadyBooked),
          res.data.booking.createdAt
        );
      } else if (res.code === 'SLOT_TAKEN') {
        persistBookingReceipt(null);
        setConfirmedReceipt(null);
        setErrorMsg(res.error || copy.allBooked);
        setStep('form');
      } else if (!res.ok) {
        submittedOnceRef.current = false;
      }
    });
  };

  const handleBookAnother = () => {
    persistBookingReceipt(null);
    clearFormDraft(BOOKING_DRAFT_KEY);
    submittedOnceRef.current = false;
    setConfirmedReceipt(null);
    setName('');
    setCity('');
    setPhone('');
    setIssueNotes('');
    setUpiUtr('');
    setErrorMsg(null);
    setStep('form');
  };

  return (
    <>
      {step === 'form' && (
        <form onSubmit={handleProceedToSummary} className="space-y-5">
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
          {/* Step 1: Plant Categories Multi-Select */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#0C472D]">
              {t.step1}
            </label>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {t.categories.map((cat) => {
                const active = selectedCategories.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                        : 'border-[#DCD6C8] bg-[#EDEAE0]/50 text-[#1C2621] hover:border-[#0C472D]'
                    }`}
                  >
                    {active && <Check className="h-3 w-3 text-[#DF9D26]" strokeWidth={2.5} />}
                    <span>{t.categoryLabels[cat] ?? cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Preferred Date (Next 7 Days) */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#0C472D]">
              {t.step2}
            </label>
            <div className="mt-2.5 grid grid-cols-4 gap-2 sm:grid-cols-7">
              {days.map((day) => {
                const active = day.iso === selectedDayIso;
                return (
                  <button
                    key={day.iso}
                    type="button"
                    onClick={() => setSelectedDayIso(day.iso)}
                    className={`flex flex-col items-center rounded-xl border px-2 py-2.5 text-center transition-colors ${
                      active
                        ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                        : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#1C2621] hover:border-[#0C472D]'
                    }`}
                  >
                    <span
                      className={`text-[10px] font-medium uppercase ${
                        active ? 'text-[#DF9D26]' : 'text-[#4A5951]'
                      }`}
                    >
                      {day.shortDay}
                    </span>
                    <span className="mt-0.5 font-serif text-lg font-semibold leading-none">
                      {day.dateNum}
                    </span>
                    <span className="mt-0.5 text-[10px] opacity-80">{day.monthShort}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Time Slot */}
          <div>
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0C472D]">
                {t.step3}
              </label>
              {loadingSlots && <Loader2 className="h-3.5 w-3.5 animate-spin text-[#4A5951]" />}
            </div>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {TIME_SLOTS.map((slot) => {
                const isTaken = bookedSlots.includes(slot);
                const isPassed = !isTaken && isSlotPassedForDate(selectedDayIso, slot);
                const isUnavailable = isTaken || isPassed;
                const active = selectedSlot === slot && !isUnavailable;
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={isUnavailable}
                    onClick={() => setSelectedSlot(slot)}
                    className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors ${
                      isUnavailable
                        ? 'cursor-not-allowed border-[#DCD6C8] bg-[#EDEAE0]/40 text-[#4A5951]/55 line-through'
                        : active
                          ? 'border-[#0C472D] bg-[#EDEAE0] text-[#0C472D] ring-1 ring-[#0C472D]'
                          : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#4A5951] hover:border-[#0C472D]'
                    }`}
                  >
                    <span>{t.timeSlots[slot] ?? slot}</span>
                    {isTaken && (
                      <span className="ml-1.5 inline-block rounded-full bg-[#8E1B24]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#8E1B24] no-underline">
                        {copy.booked}
                      </span>
                    )}
                    {isPassed && (
                      <span className="ml-1.5 inline-block rounded-full bg-[#4A5951]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#4A5951] no-underline">
                        {copy.passed}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 4: Details & Issue Notes */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div>
              <label
                htmlFor={`${idPrefix}-name`}
                className="block text-xs font-medium text-[#1C2621]"
              >
                {t.nameLabel}
              </label>
              <input
                id={`${idPrefix}-name`}
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.namePlaceholder}
                className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm text-[#1C2621] placeholder:text-[#4A5951]/60 focus:border-[#0C472D] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-city`}
                className="block text-xs font-medium text-[#1C2621]"
              >
                {t.cityLabel}
              </label>
              <input
                id={`${idPrefix}-city`}
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder={t.cityPlaceholder}
                className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm text-[#1C2621] placeholder:text-[#4A5951]/60 focus:border-[#0C472D] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-phone`}
                className="block text-xs font-medium text-[#1C2621]"
              >
                {t.phoneLabel}
              </label>
              <input
                id={`${idPrefix}-phone`}
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.phonePlaceholder}
                className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm text-[#1C2621] placeholder:text-[#4A5951]/60 focus:border-[#0C472D] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-issue`}
              className="block text-xs font-medium text-[#1C2621]"
            >
              {t.issueLabel}
            </label>
            <textarea
              id={`${idPrefix}-issue`}
              rows={2}
              value={issueNotes}
              onChange={(e) => setIssueNotes(e.target.value)}
              placeholder={t.issuePlaceholder}
              className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm text-[#1C2621] placeholder:text-[#4A5951]/60 focus:border-[#0C472D] focus:outline-none"
            />
          </div>

          <DpdpConsentCheckbox
            id={`${idPrefix}-dpdp-consent`}
            checked={dpdpConsent}
            onChange={(v) => {
              setDpdpConsent(v);
              if (v && errorMsg === DPDP_CONSENT_ERROR[lang]) setErrorMsg(null);
            }}
            lang={lang}
            purpose="booking"
          />

          {errorMsg && (
            <p className="rounded-xl border border-[#8E1B24]/30 bg-[#8E1B24]/10 px-3.5 py-2 text-xs font-medium text-[#8E1B24]">
              {errorMsg}
            </p>
          )}

          <div className="flex flex-col gap-3 border-t border-[#DCD6C8] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs text-[#4A5951]">
              <ShieldCheck className="h-4 w-4 text-[#0C472D]" strokeWidth={1.5} />
              <span>{t.feeNote}</span>
            </div>
            <button
              type="submit"
              disabled={allDayBooked}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0C472D] px-6 py-3 text-sm font-medium text-[#F7F5EE] transition-colors hover:bg-[#083521] disabled:opacity-50"
            >
              <span>{t.reviewBtn}</span>
            </button>
          </div>
        </form>
      )}

      {step === 'summary' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-[#DCD6C8] bg-[#EDEAE0]/60 p-5">
            <div className="flex items-center justify-between border-b border-[#DCD6C8] pb-3">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#4A5951]">
                  {t.summaryTag}
                </span>
                <p className="font-serif text-xl font-semibold text-[#0C472D]">{t.summaryTitle}</p>
              </div>
              <span className="font-serif text-3xl font-semibold text-[#0C472D]">₹99</span>
            </div>

            <dl className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
              <div>
                <dt className="text-[#4A5951]">{t.plantParentLabel}</dt>
                <dd className="mt-0.5 font-semibold text-[#1C2621]">
                  {name} ({city})
                </dd>
              </div>
              <div>
                <dt className="text-[#4A5951]">{t.whatsappLabel}</dt>
                <dd className="mt-0.5 font-semibold text-[#1C2621]">{phone}</dd>
              </div>
              <div>
                <dt className="text-[#4A5951]">{t.selectedSlotLabel}</dt>
                <dd className="mt-0.5 font-semibold text-[#0C472D]">
                  {selectedDayObj?.fullLabel} • {t.timeSlots[selectedSlot] ?? selectedSlot}
                </dd>
              </div>
              <div>
                <dt className="text-[#4A5951]">{t.categoriesLabel}</dt>
                <dd className="mt-0.5 font-semibold text-[#1C2621]">
                  {selectedCategories.map((c) => t.categoryLabels[c] ?? c).join(', ')}
                </dd>
              </div>
              {issueNotes.trim() && (
                <div className="sm:col-span-2">
                  <dt className="text-[#4A5951]">{t.focusLabel}</dt>
                  <dd className="mt-0.5 font-medium text-[#1C2621]">{issueNotes}</dd>
                </div>
              )}
            </dl>
          </div>

          <UpiPreferenceBox
            selectedApp={upiApp}
            onSelectApp={setUpiApp}
            amountInr={99}
            transactionNote="Mali India Video Checkup"
            utrValue={upiUtr}
            onUtrChange={setUpiUtr}
            paymentConfig={paymentConfig}
          />

          <DpdpConsentCheckbox
            id={`${idPrefix}-dpdp-consent`}
            checked={dpdpConsent}
            onChange={(v) => {
              setDpdpConsent(v);
              if (v && errorMsg === DPDP_CONSENT_ERROR[lang]) setErrorMsg(null);
            }}
            lang={lang}
            purpose="booking"
          />

          {errorMsg && (
            <p className="rounded-xl border border-[#8E1B24]/30 bg-[#8E1B24]/10 px-3.5 py-2 text-xs font-medium text-[#8E1B24]">
              {errorMsg}
            </p>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={submitting}
              onClick={handleConfirmReserve}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0C472D] px-5 py-3.5 text-xs font-semibold text-[#F7F5EE] transition-colors hover:bg-[#083521] disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#DF9D26]" />
              ) : (
                <CreditCard className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
              )}
              <span>{t.reserveBtn}</span>
            </button>

            <a
              href={whatsappConfirmUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppDirectClick}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0C472D] bg-[#F7F5EE] px-5 py-3.5 text-xs font-semibold text-[#0C472D] transition-colors hover:bg-[#EDEAE0]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              <span>{t.confirmWaBtn}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setStep('form')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A5951] hover:text-[#0C472D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>{t.editSlotBtn}</span>
          </button>
        </div>
      )}

      {step === 'confirmed' && confirmedReceipt && (
        <div className="space-y-5 py-2 text-center">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#0C472D]/20 bg-[#0C472D] text-[#DF9D26]">
            <Stethoscope className="h-6 w-6" strokeWidth={1.5} />
          </div>

          <div>
            <span className="rounded-full bg-[#DF9D26]/20 px-3 py-1 text-[11px] font-semibold text-[#1C2621]">
              {t.reservedPill}
            </span>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0C472D]">
              {t.reservedTitle}
            </h3>
            {confirmedReceipt.serverSaved ? (
              <>
                <p className="mt-1.5 text-sm text-[#4A5951]">
                  {t.refLabel} <strong className="text-[#1C2621]">{confirmedReceipt.bookingId}</strong>
                </p>
                <p className="mt-1 text-[11px] font-medium text-[#0C472D]">
                  ✓ {confirmedReceipt.alreadyBooked ? copy.alreadyBooked : copy.savedCloud}
                </p>
              </>
            ) : (
              <p className="mt-1.5 text-[11px] font-medium text-[#A84A2D]">
                {copy.whatsappPending}
              </p>
            )}
          </div>

          <div className="mx-auto max-w-md rounded-2xl border border-[#DCD6C8] bg-[#EDEAE0]/60 p-4 text-left text-xs text-[#1C2621]">
            <div className="flex items-center gap-2 font-semibold text-[#0C472D]">
              <Calendar className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
              <span>
                {confirmedReceipt.dateLabel} • {confirmedReceipt.timeSlot}
              </span>
            </div>
            <p className="mt-2 leading-relaxed text-[#4A5951]">{t.reservedBody}</p>
          </div>

          <div className="mx-auto max-w-md space-y-3">
            {confirmedReceipt.serverSaved && confirmedReceipt.phone ? (
              <UpiGatewayLiveCard
                kind="booking"
                refId={confirmedReceipt.bookingId}
                phone={confirmedReceipt.phone}
                amountInr={99}
                initialUtr={confirmedReceipt.upiUtr}
                createdAt={confirmedReceipt.createdAt}
                paymentConfig={paymentConfig}
              />
            ) : (
              <UpiPreferenceBox
                compact
                amountInr={99}
                transactionNote={
                  confirmedReceipt.serverSaved
                    ? confirmedReceipt.bookingId
                    : 'Mali India Video Checkup'
                }
                transactionRef={confirmedReceipt.serverSaved ? confirmedReceipt.bookingId : undefined}
                paymentConfig={paymentConfig}
              />
            )}
          </div>

          <div className="flex flex-col justify-center gap-2.5 sm:flex-row sm:flex-wrap">
            <a
              href={confirmedReceipt.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0C472D] px-5 py-3 text-xs font-medium text-[#F7F5EE] hover:bg-[#083521]"
            >
              <MessageCircle className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
              <span>{t.sendGetUpiBtn}</span>
            </a>

            <button
              type="button"
              onClick={handleBookAnother}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0C472D] bg-[#F7F5EE] px-5 py-3 text-xs font-semibold text-[#0C472D] hover:bg-[#EDEAE0]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{copy.bookAnother}</span>
            </button>

            {onClose && closeLabel && (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-full border border-[#DCD6C8] px-5 py-3 text-xs font-medium text-[#1C2621] hover:border-[#0C472D]"
              >
                {closeLabel}
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
};
