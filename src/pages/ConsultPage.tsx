import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  CreditCard,
  MessageCircle,
  ShieldCheck,
  Stethoscope,
  Video,
} from 'lucide-react';
import { getNextSevenDays, TIME_SLOTS } from '../utils/dates';
import { generateReferenceId } from '../utils/format';
import { buildConsultationWhatsApp } from '../utils/whatsapp';

const PLANT_CATEGORIES = [
  'Indoor',
  'Flowering',
  'Fruit Trees',
  'Vegetables',
  'Microgreens',
] as const;

interface ConsultPageProps {
  initialIssue?: string;
}

export const ConsultPage: React.FC<ConsultPageProps> = ({ initialIssue = '' }) => {
  const days = useMemo(() => getNextSevenDays(), []);

  const [selectedCategories, setSelectedCategories] = useState<string[]>(['Indoor']);
  const [selectedDayIso, setSelectedDayIso] = useState<string>(days[0]?.iso ?? '');
  const [selectedSlot, setSelectedSlot] = useState<string>(TIME_SLOTS[0]);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [issueNotes, setIssueNotes] = useState(initialIssue);
  const [step, setStep] = useState<'form' | 'summary' | 'confirmed'>('form');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [bookingRef, setBookingRef] = useState<string>('');

  useEffect(() => {
    if (initialIssue) {
      setIssueNotes(initialIssue);
    }
  }, [initialIssue]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
  };

  const selectedDayObj = days.find((d) => d.iso === selectedDayIso) ?? days[0];

  const handleProceed = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCategories.length === 0) {
      setErrorMsg('Please select at least one plant category.');
      return;
    }
    if (!name.trim() || !city.trim()) {
      setErrorMsg('Please enter your name and city.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setErrorMsg('Please enter a valid 10-digit WhatsApp number.');
      return;
    }
    setErrorMsg(null);
    setBookingRef(generateReferenceId('MI-CALL'));
    setStep('summary');
  };

  const whatsappConfirmUrl = buildConsultationWhatsApp({
    name: name.trim(),
    city: city.trim(),
    phone: phone.trim(),
    categories: selectedCategories,
    dateLabel: selectedDayObj?.fullLabel ?? 'Next available day',
    timeSlot: selectedSlot,
    issueNotes: issueNotes.trim(),
  });

  return (
    <div className="py-6 sm:py-12">
      <div className="mx-auto max-w-6xl px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Context & Inclusions Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="courtyard-card rounded-3xl p-6 sm:p-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#A84A2D]">
                <Video className="h-3.5 w-3.5 text-[#0C472D]" strokeWidth={1.6} />
                <span>Pan-India Video Clinic</span>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <h1 className="font-serif text-3xl font-medium text-[#0C472D]">
                  Live Video Garden Checkup
                </h1>
                <span className="font-serif text-3xl font-semibold text-[#A84A2D]">₹99</span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#4A5951]">
                India ke kisi bhi kone se ₹99 mein 1-on-1 live video checkup book karein. Ham aapko
                har plant problem ka poora solution batate hain —{' '}
                <strong>Kya Kare, Kya Na Kare, Kyu ho raha hai aur Kaise thik kare.</strong>
              </p>

              <ul className="mt-5 space-y-3 border-t border-[#DCD6C8] pt-4 text-xs sm:text-sm text-[#1C2621]">
                {[
                  '15-min 1-on-1 live camera inspection: Kyu patte peele pad rahe hain ya phool nahi aa rahe',
                  'Kya Kare & Kya Na Kare: exact organic khaad, neem & mitti do’s & don’ts',
                  'Kaise Thik Kare: written seasonal watering, sunlight & pruning schedule on WhatsApp',
                  'Free 1-time slot rescheduling up to 4 hours prior to call',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0C472D]/10 text-[#0C472D]">
                      <Check className="h-3 w-3" strokeWidth={2} />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Interactive Booking Flow */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#DCD6C8] bg-[#FFFDF8] p-5 sm:p-8">
              {step === 'form' && (
                <form onSubmit={handleProceed} className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#0C472D]">
                      1. Select Plant Categories
                    </label>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {PLANT_CATEGORIES.map((cat) => {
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
                            <span>{cat}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#0C472D]">
                      2. Select Date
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

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#0C472D]">
                      3. Time Slot (IST)
                    </label>
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {TIME_SLOTS.map((slot) => {
                        const active = selectedSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors ${
                              active
                                ? 'border-[#0C472D] bg-[#EDEAE0] text-[#0C472D] ring-1 ring-[#0C472D]'
                                : 'border-[#DCD6C8] bg-[#F7F5EE] text-[#4A5951] hover:border-[#0C472D]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-medium text-[#1C2621]">
                        Your Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Aarav Sharma"
                        className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-city" className="block text-xs font-medium text-[#1C2621]">
                        City *
                      </label>
                      <input
                        id="c-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Indore / Mumbai / Jaipur"
                        className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-phone" className="block text-xs font-medium text-[#1C2621]">
                        WhatsApp Number *
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile"
                        className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-issue" className="block text-xs font-medium text-[#1C2621]">
                      Plant Symptoms / Questions (Optional)
                    </label>
                    <textarea
                      id="c-issue"
                      rows={2}
                      value={issueNotes}
                      onChange={(e) => setIssueNotes(e.target.value)}
                      placeholder="e.g., Tulsi drying out, Meethi Neem white spots, or balcony terrace setup"
                      className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p className="rounded-xl border border-[#8E1B24]/30 bg-[#8E1B24]/10 px-3.5 py-2 text-xs font-medium text-[#8E1B24]">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-col gap-3 border-t border-[#DCD6C8] pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#4A5951]">
                      <ShieldCheck className="h-4 w-4 text-[#0C472D]" strokeWidth={1.5} />
                      ₹99 only • Free reschedule up to 4 hrs prior
                    </span>
                    <button
                      type="submit"
                      className="rounded-full bg-[#0C472D] px-6 py-3 text-sm font-semibold text-[#F7F5EE] hover:bg-[#083521]"
                    >
                      Review ₹99 Slot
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
                          Appointment Summary
                        </span>
                        <p className="font-serif text-xl font-semibold text-[#0C472D]">
                          15-Min Live Video Diagnosis
                        </p>
                      </div>
                      <span className="font-serif text-3xl font-semibold text-[#0C472D]">₹99</span>
                    </div>

                    <dl className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                      <div>
                        <dt className="text-[#4A5951]">Plant Parent</dt>
                        <dd className="mt-0.5 font-semibold text-[#1C2621]">
                          {name} ({city})
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#4A5951]">WhatsApp Number</dt>
                        <dd className="mt-0.5 font-semibold text-[#1C2621]">{phone}</dd>
                      </div>
                      <div>
                        <dt className="text-[#4A5951]">Selected Slot</dt>
                        <dd className="mt-0.5 font-semibold text-[#0C472D]">
                          {selectedDayObj?.fullLabel} • {selectedSlot}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#4A5951]">Categories</dt>
                        <dd className="mt-0.5 font-semibold text-[#1C2621]">
                          {selectedCategories.join(', ')}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setStep('confirmed')}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0C472D] px-5 py-3.5 text-xs font-semibold text-[#F7F5EE] hover:bg-[#083521]"
                    >
                      <CreditCard className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
                      <span>Reserve ₹99 Slot &amp; Request UPI Link</span>
                    </button>

                    <a
                      href={whatsappConfirmUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0C472D] bg-[#F7F5EE] px-5 py-3.5 text-xs font-semibold text-[#0C472D] hover:bg-[#EDEAE0]"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                      <span>Confirm Directly on WhatsApp</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep('form')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A5951] hover:text-[#0C472D]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Edit slot or details</span>
                  </button>
                </div>
              )}

              {step === 'confirmed' && (
                <div className="space-y-5 py-4 text-center">
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#0C472D] text-[#DF9D26]">
                    <Stethoscope className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="rounded-full bg-[#DF9D26]/20 px-3 py-1 text-[11px] font-semibold text-[#1C2621]">
                      Slot Request Reserved • Fee ₹99
                    </span>
                    <h2 className="mt-3 font-serif text-2xl font-semibold text-[#0C472D]">
                      Send Slot on WhatsApp to Receive ₹99 UPI Link
                    </h2>
                    <p className="mt-1 text-sm text-[#4A5951]">
                      Reference ID: <strong className="text-[#1C2621]">{bookingRef}</strong>
                    </p>
                  </div>

                  <div className="mx-auto max-w-md rounded-2xl border border-[#DCD6C8] bg-[#EDEAE0]/60 p-4 text-left text-xs">
                    <div className="flex items-center gap-2 font-semibold text-[#0C472D]">
                      <Calendar className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
                      <span>
                        {selectedDayObj?.fullLabel} • {selectedSlot}
                      </span>
                    </div>
                    <p className="mt-2 leading-relaxed text-[#4A5951]">
                      Tap below to message our Indore Plant Clinic on WhatsApp (+91 7610232411) for
                      your ₹99 UPI payment link. During the call we cover Kya Kare, Kya Na Kare,
                      Kyu aur Kaise step-by-step.
                    </p>
                  </div>

                  <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <a
                      href={whatsappConfirmUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0C472D] px-6 py-3 text-xs font-medium text-[#F7F5EE]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
                      <span>Send Booking &amp; Get ₹99 UPI Link</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setStep('form')}
                      className="rounded-full border border-[#DCD6C8] px-6 py-3 text-xs font-medium text-[#1C2621]"
                    >
                      Book Another Slot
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
