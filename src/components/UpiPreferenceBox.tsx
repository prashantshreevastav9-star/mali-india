import React, { useState } from 'react';
import { Check, Copy, Download, ExternalLink, QrCode, Smartphone } from 'lucide-react';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import { DEFAULT_PAYMENT_CONFIG, type PaymentConfig } from '../utils/api';
import { formatINR } from '../utils/format';

export type UpiAppOption = 'PhonePe' | 'GPay' | 'Paytm' | 'Any UPI';

const UPI_APPS: UpiAppOption[] = ['PhonePe', 'GPay', 'Paytm', 'Any UPI'];

function sanitizeSafeQrUrl(raw?: string): string {
  const val = raw?.trim() ?? '';
  if (!val || val.startsWith('//')) return '';
  if (val.startsWith('./') || val.startsWith('/')) return val;
  try {
    const parsed = new URL(val);
    if (parsed.protocol === 'https:') return parsed.toString();
  } catch {
    // reject unsafe schemes
  }
  return '';
}

const COPY: Record<
  Language,
  {
    title: string;
    sub: string;
    upiLabel: string;
    nameLabel: string;
    copyBtn: string;
    copiedBtn: string;
    openAppBtn: string;
    openAppNote: string;
    payAmount: string;
    appLabel: string;
    utrLabel: string;
    utrPh: string;
    saveQr: string;
    showQr: string;
    hideQr: string;
    screenshotNote: string;
  }
> = {
  en: {
    title: 'Direct UPI Payment (0% Extra Fee)',
    sub: 'Pay directly in 1 tap via PhonePe / GPay / Paytm, scan QR, or copy UPI ID, then share screenshot on WhatsApp.',
    upiLabel: 'UPI ID',
    nameLabel: 'Account Name',
    copyBtn: 'Copy UPI ID',
    copiedBtn: 'Copied!',
    openAppBtn: 'Pay via UPI App',
    openAppNote: 'If direct app link fails on mobile, save QR or copy UPI ID to pay.',
    payAmount: 'Amount to Pay',
    appLabel: 'Paying via',
    utrLabel: 'UPI UTR / Transaction Ref (Optional)',
    utrPh: 'e.g. 432198765432 (if already paid)',
    saveQr: 'Save / View QR',
    showQr: 'Show QR Code',
    hideQr: 'Hide QR Code',
    screenshotNote:
      'Already paid? Paste your 12-digit UTR above or share screenshot on WhatsApp in the next step!',
  },
  hi: {
    title: 'सीधा UPI भुगतान (0% अतिरिक्त शुल्क)',
    sub: '1-टैप में PhonePe / GPay / Paytm खोलें, QR स्कैन करें या UPI ID कॉपी करके पे करें, फिर WhatsApp पर स्क्रीनशॉट भेजें।',
    upiLabel: 'UPI ID',
    nameLabel: 'खाता नाम',
    copyBtn: 'UPI कॉपी करें',
    copiedBtn: 'कॉपी हो गया!',
    openAppBtn: 'UPI ऐप से पे करें',
    openAppNote: 'यदि फोन पर सीधा ऐप न खुले तो QR सेव करें या UPI ID कॉपी करके पे करें।',
    payAmount: 'कुल राशि',
    appLabel: 'किस ऐप से पे करेंगे',
    utrLabel: 'UPI UTR / ट्रांज़ैक्शन नंबर (वैकल्पिक)',
    utrPh: 'जैसे 432198765432 (यदि पेमेंट हो चुका हो)',
    saveQr: 'QR डाउनलोड / देखें',
    showQr: 'QR कोड देखें',
    hideQr: 'QR छिपाएं',
    screenshotNote:
      'पेमेंट कर दिया हो तो ऊपर UTR डालें या अगले चरण में WhatsApp पर स्क्रीनशॉट भेज दें!',
  },
  hinglish: {
    title: 'Direct UPI Payment (0% Extra Charge)',
    sub: '1-Tap me PhonePe / GPay / Paytm kholein, QR scan karein ya UPI ID copy karke pay karein, fir WhatsApp par screenshot bhej dein.',
    upiLabel: 'UPI ID',
    nameLabel: 'Bank Name',
    copyBtn: 'Copy UPI ID',
    copiedBtn: 'Copied!',
    openAppBtn: 'UPI App Se Pay Karein',
    openAppNote: 'Agar direct app na khule to QR save karke ya UPI ID copy karke pay karein.',
    payAmount: 'Payable Amount',
    appLabel: 'Kis App Se Pay Karenge',
    utrLabel: 'UPI UTR / Transaction Ref (Optional)',
    utrPh: 'jaise 432198765432 (agar abhi pay kar diya ho)',
    saveQr: 'QR Save / Dekhein',
    showQr: 'QR Code Dekhein',
    hideQr: 'QR Band Karein',
    screenshotNote:
      'Payment kar diya ho to upar optional UTR daalein ya agle step me WhatsApp par screenshot bhej dein!',
  },
};

interface UpiPreferenceBoxProps {
  selectedApp?: UpiAppOption;
  onSelectApp?: (app: UpiAppOption) => void;
  amountInr?: number;
  transactionNote?: string;
  utrValue?: string;
  onUtrChange?: (val: string) => void;
  paymentConfig?: PaymentConfig;
  compact?: boolean;
}

export const UpiPreferenceBox: React.FC<UpiPreferenceBoxProps> = ({
  selectedApp = 'PhonePe',
  onSelectApp,
  amountInr,
  transactionNote,
  utrValue,
  onUtrChange,
  paymentConfig = DEFAULT_PAYMENT_CONFIG,
  compact = false,
}) => {
  const { lang } = useLanguage();
  const c = COPY[lang];
  const [copied, setCopied] = useState(false);
  const [compactQrOpen, setCompactQrOpen] = useState(false);

  const upiId = paymentConfig.upiId?.trim() || DEFAULT_PAYMENT_CONFIG.upiId;
  const payeeName = paymentConfig.payeeName?.trim() || DEFAULT_PAYMENT_CONFIG.payeeName;
  const qrUrl = paymentConfig.showQr ? sanitizeSafeQrUrl(paymentConfig.qrImageUrl) : '';
  const showQrCard = Boolean(qrUrl) && (!compact || compactQrOpen);

  const upiParams = new URLSearchParams({
    pa: upiId,
    pn: payeeName,
    cu: 'INR',
  });
  if (typeof amountInr === 'number' && amountInr > 0) {
    upiParams.set('am', amountInr.toFixed(2).replace(/\.00$/, ''));
  }
  if (transactionNote?.trim()) {
    upiParams.set('tn', transactionNote.trim().slice(0, 50));
  }
  const upiDeepLink = `upi://pay?${upiParams.toString()}`;

  const handleCopyUpi = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(upiId).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="rounded-2xl border border-[#DF9D26]/55 bg-[#FFFDF8] p-3.5 sm:p-4 text-xs text-left">
      {/* Header + Amount Pill */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-semibold text-[#0C472D]">
          <QrCode className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.8} />
          <span>{c.title}</span>
        </div>
        {typeof amountInr === 'number' && amountInr > 0 && (
          <span className="rounded-full bg-[#0C472D] px-3 py-0.5 font-serif text-sm font-semibold text-[#DF9D26]">
            {c.payAmount}: {formatINR(amountInr)}
          </span>
        )}
      </div>

      {!compact && <p className="mt-1.5 text-[11px] leading-relaxed text-[#4A5951]">{c.sub}</p>}

      {/* Scannable PhonePe / UPI ID, 1-Tap Pay & Copy Box */}
      <div className="mt-3 rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] p-3 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#4A5951]">
              {c.upiLabel} • {payeeName}
            </p>
            <p className="mt-0.5 font-mono text-sm font-bold text-[#0C472D] select-all break-all">
              {upiId}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {typeof amountInr === 'number' && amountInr > 0 && (
              <a
                href={upiDeepLink}
                className="inline-flex items-center gap-1 rounded-full bg-[#0C472D] px-3 py-1.5 text-[11px] font-semibold text-[#DF9D26] hover:bg-[#083521] transition-colors"
              >
                <ExternalLink className="h-3 w-3" />
                <span>{c.openAppBtn}</span>
              </a>
            )}

            <button
              type="button"
              onClick={handleCopyUpi}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                copied
                  ? 'bg-[#0C472D] text-[#DF9D26]'
                  : 'border border-[#0C472D] bg-[#FFFDF8] text-[#0C472D] hover:bg-[#EDEAE0]'
              }`}
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? c.copiedBtn : c.copyBtn}</span>
            </button>

            {compact && qrUrl && (
              <button
                type="button"
                onClick={() => setCompactQrOpen((v) => !v)}
                className="inline-flex items-center gap-1 rounded-full border border-[#DCD6C8] bg-[#FFFDF8] px-2.5 py-1.5 text-[11px] font-semibold text-[#0C472D] hover:border-[#0C472D]"
              >
                <QrCode className="h-3.5 w-3.5 text-[#DF9D26]" />
                <span>{compactQrOpen ? c.hideQr : c.showQr}</span>
              </button>
            )}
          </div>
        </div>

        <p className="text-[10.5px] text-[#4A5951]">{c.openAppNote}</p>

        {/* Official PhonePe QR Image Frame */}
        {showQrCard && (
          <div className="mt-2 flex flex-col items-center rounded-xl border border-[#DCD6C8] bg-[#1C2621] p-3 text-center">
            <img
              src={qrUrl}
              alt={`Mali India UPI QR - ${payeeName}`}
              loading="lazy"
              className="w-44 sm:w-48 rounded-lg object-contain shadow-md"
            />
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-[11px]">
              <span className="font-semibold text-[#F7F5EE]">{payeeName}</span>
              <a
                href={qrUrl}
                download="Mali-India-UPI-QR.jpg"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#DF9D26] hover:underline"
              >
                <Download className="h-3 w-3" />
                <span>{c.saveQr}</span>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* App Chips (Full Checkout / Summary mode) */}
      {!compact && onSelectApp && (
        <div className="mt-3">
          <p className="mb-1.5 flex items-center gap-1 text-[11px] font-semibold text-[#0C472D]">
            <Smartphone className="h-3.5 w-3.5 text-[#DF9D26]" />
            <span>{c.appLabel}:</span>
          </p>
          <div className="flex flex-wrap gap-1.5">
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
        </div>
      )}

      {/* Optional UTR Ref Field */}
      {!compact && onUtrChange && (
        <div className="mt-3">
          <label className="block text-[11px] font-semibold text-[#0C472D] mb-1">
            {c.utrLabel}
          </label>
          <input
            type="text"
            maxLength={32}
            value={utrValue ?? ''}
            onChange={(e) => onUtrChange(e.target.value.replace(/[^a-zA-Z0-9-]/g, ''))}
            placeholder={c.utrPh}
            className="w-full rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] px-3 py-2 text-xs font-mono text-[#1C2621] focus:border-[#0C472D] focus:outline-none"
          />
        </div>
      )}

      <p className="mt-2.5 rounded-lg bg-[#EDEAE0]/70 px-2.5 py-1.5 text-[11px] font-medium text-[#0C472D]">
        📸 {c.screenshotNote}
      </p>
    </div>
  );
};
