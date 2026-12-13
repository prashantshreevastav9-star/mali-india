import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import {
  DEFAULT_PAYMENT_CONFIG,
  fetchPaymentStatusApi,
  prefetchFormToken,
  submitPaymentUtrApi,
  type PaymentConfig,
} from '../utils/api';
import { formatINR } from '../utils/format';
import { validateUpiUtrInput } from '../utils/validation';
import { UpiPreferenceBox } from './UpiPreferenceBox';

interface UpiGatewayLiveCardProps {
  kind: 'order' | 'booking';
  refId: string;
  phone: string;
  amountInr: number;
  initialUtr?: string;
  createdAt?: string;
  paymentConfig?: PaymentConfig;
}

const EXPIRY_WINDOW_MS = 15 * 60 * 1000;

const COPY: Record<
  Language,
  {
    timerTitle: string;
    timerExpired: string;
    lateHint: string;
    autoBadge: string;
    manualBadge: string;
    utrPromptTitle: string;
    utrPlaceholder: string;
    utrBtn: string;
    verifyingTitle: string;
    verifyingAutoBody: string;
    verifyingManualBody: string;
    confirmedTitle: string;
    confirmedBody: string;
    utrLockedLabel: string;
    amountLabel: string;
    checkNowBtn: string;
  }
> = {
  en: {
    timerTitle: 'Complete UPI payment within',
    timerExpired: 'Payment link window ended',
    lateHint: 'Already paid? Do not pay twice — enter your 12-digit UTR below to confirm.',
    autoBadge: 'Auto-Verify Active',
    manualBadge: 'Direct Bank UPI • Verified UTR Lock',
    utrPromptTitle: 'Already Paid? Enter 12-Digit UTR to Lock & Verify',
    utrPlaceholder: 'Enter 12-digit UTR (e.g. 432198765432)',
    utrBtn: 'Verify & Lock UTR',
    verifyingTitle: 'Verifying Your Payment',
    verifyingAutoBody:
      'Checking directly with the bank gateway — this box updates automatically once confirmed.',
    verifyingManualBody:
      'Your UTR is safely locked. We are matching it against PhonePe/Bank receipt & will confirm shortly.',
    confirmedTitle: 'Payment Verified & Confirmed',
    confirmedBody: 'Thank you! We received your payment cleanly and locked your booking.',
    utrLockedLabel: 'Locked UTR Ref',
    amountLabel: 'Paid / Due',
    checkNowBtn: 'Refresh Status',
  },
  hi: {
    timerTitle: 'UPI भुगतान इस समय में पूरा करें',
    timerExpired: 'भुगतान समय सीमा समाप्त',
    lateHint: 'यदि पेमेंट हो चुका है तो दोबारा पे न करें — नीचे 12 अंकों का UTR दर्ज करें।',
    autoBadge: 'ऑटो-वेरिफाई सक्रिय',
    manualBadge: 'सीधा बैंक UPI • लॉक UTR सुरक्षा',
    utrPromptTitle: 'पेमेंट कर दिया? वेरिफाई करने के लिए 12-अंकों का UTR डालें',
    utrPlaceholder: '12-अंकों का UTR (जैसे 432198765432)',
    utrBtn: 'UTR लॉक व वेरिफाई करें',
    verifyingTitle: 'आपका पेमेंट वेरिफाई हो रहा है',
    verifyingAutoBody:
      'बैंक गेटवे से सीधी जांच चल रही है — कन्फर्म होते ही यह कार्ड अपने-आप अपडेट होगा।',
    verifyingManualBody:
      'आपका UTR सुरक्षित रूप से लॉक हो गया है। बैंक ऐप में मिलान होते ही तुरंत कन्फर्म किया जाएगा।',
    confirmedTitle: 'भुगतान सत्यापित व कन्फर्म हो गया',
    confirmedBody: 'धन्यवाद! आपका पेमेंट सफलतापूर्वक प्राप्त और सत्यापित हो गया है।',
    utrLockedLabel: 'लॉक UTR नंबर',
    amountLabel: 'राशि',
    checkNowBtn: 'स्थिति जांचें',
  },
  hinglish: {
    timerTitle: 'Is time ke andar UPI pay karein',
    timerExpired: 'Payment time window khatam',
    lateHint: 'Agar pay kar diya ho to dobara pay na karein — neeche 12-digit UTR daalein.',
    autoBadge: 'Auto-Verify On',
    manualBadge: 'Direct Bank UPI • UTR Lock Guard',
    utrPromptTitle: 'Payment Kar Diya? Verify Karne Ke Liye 12-Digit UTR Daalein',
    utrPlaceholder: '12-digit UTR (jaise 432198765432)',
    utrBtn: 'Verify & Lock UTR',
    verifyingTitle: 'Payment Verify Ho Raha Hai',
    verifyingAutoBody:
      'Bank gateway se seedha check chal raha hai — confirm hote hi ye card update hoga.',
    verifyingManualBody:
      'Aapka UTR lock ho gaya hai. PhonePe/Bank app me amount match hote hi turant confirm ho jayega.',
    confirmedTitle: 'Payment Verified & Confirmed',
    confirmedBody: 'Dhanyawad! Aapki payment verify ho gayi hai.',
    utrLockedLabel: 'Locked UTR',
    amountLabel: 'Amount',
    checkNowBtn: 'Status Check',
  },
};

export const UpiGatewayLiveCard: React.FC<UpiGatewayLiveCardProps> = ({
  kind,
  refId,
  phone,
  amountInr,
  initialUtr,
  createdAt,
  paymentConfig = DEFAULT_PAYMENT_CONFIG,
}) => {
  const { lang } = useLanguage();
  const c = COPY[lang];

  const [status, setStatus] = useState<string>('pending');
  const [lockedUtr, setLockedUtr] = useState<string | null>(initialUtr?.trim() || null);
  const [utrDraft, setUtrDraft] = useState('');
  const [submittingUtr, setSubmittingUtr] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const [autoVerifyEnabled, setAutoVerifyEnabled] = useState(
    Boolean(paymentConfig.autoVerifyEnabled)
  );
  const [nowMs, setNowMs] = useState(() => Date.now());

  const startMs = createdAt ? Date.parse(createdAt) : Date.now();
  const expiresMs = (Number.isFinite(startMs) ? startMs : Date.now()) + EXPIRY_WINDOW_MS;
  const remainingMs = Math.max(0, expiresMs - nowMs);
  const isExpired = status === 'pending' && !lockedUtr && remainingMs === 0;
  const pctLeft = Math.max(0, Math.min(1, remainingMs / EXPIRY_WINDOW_MS));
  const ringCircumference = 100.53;
  const ringOffset = ringCircumference * (1 - pctLeft);

  const mins = Math.floor(remainingMs / 60000);
  const secs = Math.floor((remainingMs % 60000) / 1000);
  const timerLabel = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  useEffect(() => {
    void prefetchFormToken();
  }, []);

  useEffect(() => {
    if (status === 'confirmed' || status === 'cancelled') return;
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [status]);

  const pollStatus = async (manualTrigger = false) => {
    if (!refId || !phone) return;
    if (manualTrigger) setCheckingStatus(true);
    const res = await fetchPaymentStatusApi(kind, refId, phone);
    if (manualTrigger) setCheckingStatus(false);
    if (res.ok && res.data) {
      setStatus(res.data.status);
      setAutoVerifyEnabled(res.data.autoVerifyEnabled);
      if (res.data.upiUtr) setLockedUtr(res.data.upiUtr);
    }
  };

  useEffect(() => {
    if (status !== 'pending' && status !== 'verifying') return;
    void pollStatus(false);
    const interval = window.setInterval(() => {
      void pollStatus(false);
    }, 5000);
    return () => window.clearInterval(interval);
  }, [kind, refId, phone, status]);

  const handleUtrSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingUtr) return;
    const check = validateUpiUtrInput(utrDraft);
    if (!check.valid || !check.normalized) {
      setErrMsg(check.reason || c.utrPlaceholder);
      return;
    }

    setErrMsg(null);
    setSubmittingUtr(true);
    const res = await submitPaymentUtrApi({
      kind,
      ref: refId,
      phone,
      utr: check.normalized,
    });
    setSubmittingUtr(false);

    if (res.ok && res.data) {
      setLockedUtr(res.data.upiUtr);
      if (res.data.status && res.data.status !== 'pending') {
        setStatus(res.data.status);
      }
      setUtrDraft('');
      return;
    }

    setErrMsg(res.error || 'Could not verify UTR right now. Please check and retry.');
  };

  const isConfirmed =
    status === 'confirmed' || status === 'packed' || status === 'dispatched' || status === 'delivered' || status === 'completed';

  if (isConfirmed) {
    return (
      <div className="rounded-2xl border border-[#0C472D]/30 bg-[#0C472D]/6 p-5 text-center space-y-3">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0C472D] text-[#DF9D26] shadow">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div>
          <h4 className="font-serif text-lg font-semibold text-[#0C472D]">{c.confirmedTitle}</h4>
          <p className="mt-1 text-xs text-[#4A5951]">{c.confirmedBody}</p>
        </div>
        <div className="mx-auto max-w-xs rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3.5 py-2.5 text-xs space-y-1">
          <div className="flex justify-between">
            <span className="text-[#4A5951]">{c.amountLabel}</span>
            <span className="font-semibold text-[#0C472D]">{formatINR(amountInr)}</span>
          </div>
          {lockedUtr && (
            <div className="flex justify-between">
              <span className="text-[#4A5951]">{c.utrLockedLabel}</span>
              <span className="font-mono font-semibold text-[#1C2621]">{lockedUtr}</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#DCD6C8] bg-[#FFFDF8] overflow-hidden text-left shadow-sm">
      {/* Top Gateway Status Strip with 15-Min Countdown Ring */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0C472D] px-4 py-3 text-[#F7F5EE]">
        <div className="flex items-center gap-2.5">
          {!lockedUtr ? (
            <div className="relative h-10 w-10 shrink-0">
              <svg viewBox="0 0 36 36" className="h-10 w-10 -rotate-90">
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  stroke="rgba(247,245,238,0.18)"
                  strokeWidth="3"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  stroke={isExpired ? '#A84A2D' : '#DF9D26'}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                />
              </svg>
              <div className="absolute inset-0 grid place-items-center font-mono text-[10px] font-bold text-[#F7F5EE]">
                {timerLabel}
              </div>
            </div>
          ) : (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DF9D26]/20 text-[#DF9D26]">
              <ShieldCheck className="h-5 w-5" />
            </div>
          )}

          <div>
            <p className="text-xs font-semibold text-[#FFFFFF]">
              {lockedUtr ? c.verifyingTitle : isExpired ? c.timerExpired : c.timerTitle}
            </p>
            <p className="text-[10.5px] text-[#EDEAE0]/80 flex items-center gap-1">
              <Lock className="h-3 w-3 text-[#DF9D26]" />
              <span>{autoVerifyEnabled ? c.autoBadge : c.manualBadge}</span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void pollStatus(true)}
          disabled={checkingStatus}
          className="inline-flex items-center gap-1 rounded-full border border-[#DF9D26]/50 bg-[#083521] px-3 py-1 text-[10.5px] font-semibold text-[#DF9D26] hover:bg-[#062919]"
        >
          {checkingStatus && <Loader2 className="h-3 w-3 animate-spin" />}
          <span>{c.checkNowBtn}</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="p-3.5 sm:p-4 space-y-3.5">
        {lockedUtr ? (
          <div className="rounded-xl border border-[#0C472D]/20 bg-[#F7F5EE] p-4 text-center space-y-3">
            <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0C472D]/10 text-[#0C472D]">
              <Loader2 className="h-5 w-5 animate-spin text-[#0C472D]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#0C472D]">{c.verifyingTitle}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A5951]">
                {autoVerifyEnabled ? c.verifyingAutoBody : c.verifyingManualBody}
              </p>
            </div>
            <div className="mx-auto max-w-xs rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3.5 py-2 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-[#4A5951]">{c.utrLockedLabel}</span>
                <span className="font-mono font-bold text-[#0C472D]">{lockedUtr}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#4A5951]">{c.amountLabel}</span>
                <span className="font-semibold text-[#1C2621]">{formatINR(amountInr)}</span>
              </div>
            </div>
          </div>
        ) : (
          <>
            {isExpired && (
              <div className="flex items-start gap-2 rounded-xl border border-[#DF9D26]/60 bg-[#DF9D26]/12 px-3 py-2 text-[11px] font-medium text-[#1C2621]">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#A84A2D]" />
                <span>{c.lateHint}</span>
              </div>
            )}

            <UpiPreferenceBox
              compact
              amountInr={amountInr}
              transactionNote={refId}
              transactionRef={refId}
              paymentConfig={paymentConfig}
            />

            <form
              onSubmit={handleUtrSubmit}
              className="rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] p-3 space-y-2"
            >
              <label className="block text-[11px] font-semibold text-[#0C472D]">
                {c.utrPromptTitle}
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  maxLength={28}
                  value={utrDraft}
                  onChange={(e) => setUtrDraft(e.target.value.replace(/[^a-zA-Z0-9-]/g, ''))}
                  placeholder={c.utrPlaceholder}
                  className="flex-1 rounded-xl border border-[#DCD6C8] bg-[#FFFDF8] px-3 py-2 text-xs font-mono text-[#1C2621] focus:border-[#0C472D] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={submittingUtr || !utrDraft.trim()}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0C472D] px-4 py-2 text-xs font-semibold text-[#F7F5EE] hover:bg-[#083521] disabled:opacity-55"
                >
                  {submittingUtr ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#DF9D26]" />
                  ) : (
                    <ShieldCheck className="h-3.5 w-3.5 text-[#DF9D26]" />
                  )}
                  <span>{c.utrBtn}</span>
                </button>
              </div>
              {errMsg && (
                <p className="flex items-start gap-1.5 text-[11px] font-medium text-[#8E1B24]">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{errMsg}</span>
                </p>
              )}
            </form>
          </>
        )}
      </div>
    </div>
  );
};
