import React, { useState } from 'react';
import { Check, Home, MapPin, MessageCircle, Sprout } from 'lucide-react';
import { INDORE_SERVICE_AREAS } from '../data/community';
import { generateReferenceId } from '../utils/format';
import { buildIndoreVisitWhatsApp } from '../utils/whatsapp';

const GARDEN_SIZES = ['Balcony', 'Terrace', 'Lawn'] as const;

export const IndoreCarePage: React.FC = () => {
  const [area, setArea] = useState<string>(INDORE_SERVICE_AREAS[0]);
  const [gardenSize, setGardenSize] = useState<string>('Balcony');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 10) {
      setErrorMsg('Please enter your name and valid 10-digit Indore mobile number.');
      return;
    }
    setErrorMsg(null);
    setSubmittedRef(generateReferenceId('IND-MALI'));
  };

  const whatsappUrl = buildIndoreVisitWhatsApp({
    name: name.trim(),
    phone: phone.trim(),
    area,
    gardenSize,
    notes: notes.trim(),
  });

  return (
    <div className="py-6 sm:py-12">
      <div className="mx-auto max-w-6xl px-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Service Overview */}
          <div className="lg:col-span-6 space-y-5">
            <div className="courtyard-card rounded-3xl p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#A84A2D]/30 bg-[#F7F5EE] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#A84A2D]">
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>Indore Exclusive • 15-Day Recurring Care</span>
              </div>

              <h1 className="mt-3 font-serif text-3xl font-medium text-[#0C472D] sm:text-4xl">
                Indore Home Mali Service
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4A5951]">
                Trusted by 200+ homes across Indore. Our trained organic malis visit twice every
                month so your balconies, kitchen gardens, and lawns stay vibrant without chemicals.
              </p>

              <ul className="mt-5 space-y-3 border-t border-[#DCD6C8] pt-4 text-xs sm:text-sm text-[#1C2621]">
                {[
                  'Bi-monthly scheduled visits (every 15 days) with consistent specialist care',
                  'Topsoil loosening (gudai), deadheading & scientific 45° pruning',
                  'Pure Vermicompost + Neem Khali feeding & sunset organic Neem shield',
                  'Seasonal kitchen vegetable, Tulsi, Kadi Patta & flowering setups',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DF9D26]/25 text-[#0C472D]">
                      <Check className="h-3 w-3" strokeWidth={2} />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl border border-[#DCD6C8] bg-[#F7F5EE] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0C472D]">
                  Covered Indore Neighbourhoods (452xxx)
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {INDORE_SERVICE_AREAS.map((loc) => (
                    <span
                      key={loc}
                      className="rounded-full border border-[#DCD6C8] bg-[#EDEAE0]/60 px-2.5 py-0.5 text-[11px] text-[#4A5951]"
                    >
                      {loc}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Enquiry Form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[#DCD6C8] bg-[#FFFDF8] p-5 sm:p-8">
              {!submittedRef ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center gap-2">
                    <Sprout className="h-5 w-5 text-[#0C472D]" strokeWidth={1.5} />
                    <h2 className="font-serif text-2xl font-semibold text-[#0C472D]">
                      Request an Indore Home Visit
                    </h2>
                  </div>

                  <div>
                    <label
                      htmlFor="indore-page-area"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0C472D]"
                    >
                      Select Your Indore Locality
                    </label>
                    <select
                      id="indore-page-area"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
                    >
                      {INDORE_SERVICE_AREAS.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#0C472D]">
                      Garden Space Size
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
                                ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                                : 'border-[#DCD6C8] bg-[#EDEAE0]/50 text-[#1C2621]'
                            }`}
                          >
                            <Home className="h-3.5 w-3.5" strokeWidth={1.5} />
                            <span>{size}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ind-name" className="block text-xs font-medium text-[#1C2621]">
                        Resident Name *
                      </label>
                      <input
                        id="ind-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="ind-phone" className="block text-xs font-medium text-[#1C2621]">
                        WhatsApp / Phone *
                      </label>
                      <input
                        id="ind-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit Indore mobile"
                        className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ind-notes" className="block text-xs font-medium text-[#1C2621]">
                      Approximate Pot Count / Garden Goals (Optional)
                    </label>
                    <textarea
                      id="ind-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g., 30 terrace pots, want new Tulsi & Kadi Patta + 15-day maintenance"
                      className="mt-1 w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3.5 py-2.5 text-sm focus:border-[#0C472D] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p className="rounded-xl border border-[#8E1B24]/30 bg-[#8E1B24]/10 px-3.5 py-2 text-xs font-medium text-[#8E1B24]">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#0C472D] px-6 py-3.5 text-sm font-semibold text-[#F7F5EE] hover:bg-[#083521]"
                  >
                    Submit Indore Visit Request
                  </button>
                </form>
              ) : (
                <div className="space-y-5 py-6 text-center">
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#0C472D] text-[#DF9D26]">
                    <Check className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <div>
                    <span className="rounded-full bg-[#EDEAE0] px-3 py-1 text-[11px] font-semibold text-[#0C472D]">
                      Request Reference: {submittedRef}
                    </span>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0C472D]">
                      Indore Home Mali Request Ready
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#4A5951]">
                      Tap below to confirm your <strong>{area}</strong> ({gardenSize}) visit window
                      on WhatsApp (+91 7610232411).
                    </p>
                  </div>
                  <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0C472D] px-6 py-3 text-xs font-semibold text-[#F7F5EE]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.5} />
                      <span>Confirm on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="rounded-full border border-[#DCD6C8] px-6 py-3 text-xs font-medium text-[#1C2621]"
                    >
                      Submit Another Request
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
