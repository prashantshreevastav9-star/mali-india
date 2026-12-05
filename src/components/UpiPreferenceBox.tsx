import React, { useState } from 'react';
import { Check, Copy, Download, QrCode, Smartphone } from 'lucide-react';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import { DEFAULT_PAYMENT_CONFIG, type PaymentConfig } from '../utils/api';
import { formatINR } from '../utils/format';

export type UpiAppOption = 'PhonePe' | 'GPay' | 'Paytm' | 'Any UPI';

const UPI_APPS: UpiAppOption[] = ['PhonePe', 'GPay', 'Paytm', 'Any UPI'];

const COPY: Record<
  Language,
  {
    title: string;
    sub: string;
    upiLabel: string;
    nameLabel: string;
    copyBtn: string;
    copiedBtn: string;
    payAmount: string;
    appLabel: string;
    saveQr: string;
    showQr: string;
    hideQr: string;
    screenshotNote: string;
  }
> = {
  en: {
    title: 'Direct UPI Payment (0% Extra Fee)',
    sub: 'Scan QR or copy our UPI ID to pay via PhonePe / GPay / Paytm, then share payment screenshot on WhatsApp.',
    upiLabel: 'UPI ID',
    nameLabel: 'Account Name',
    copyBtn: 'Copy UPI ID',
    copiedBtn: 'Copied!',
    payAmount: 'Amount to Pay',
    appLabel: 'Paying via',
    saveQr: 'Save / View QR',
    showQr: 'Show QR Code',
    hideQr: 'Hide QR Code',
    screenshotNote:
      'No UTR number needed — just share your payment screenshot on WhatsApp in the next step!',
  },
  hi: {
    title: 'सीधा UPI भुगतान (0% अतिरिक्त शुल्क)',
    sub: 'QR कोड स्कैन करें या UPI ID कॉपी करके PhonePe / GPay / Paytm से पे करें, फिर WhatsApp पर स्क्रीनशॉट भेजें।',
    upiLabel: 'UPI ID',
    nameLabel: 'खाता नाम',
    copyBtn: 'UPI कॉपी करें',
    copiedBtn: 'कॉपी हो गया!',
    payAmount: 'कुल राशि',
    appLabel: 'किस ऐप से पे करेंगे',
    saveQr: 'QR डाउनलोड / देखें',
    showQr: 'QR कोड देखें',
    hideQr: 'QR छिपाएं',
    screenshotNote:
      'UTR नंबर की जरूरत नहीं — अगले चरण में WhatsApp पर बस पेमेंट स्क्रीनशॉट भेज दें!',
  },
  hinglish: {
    title: 'Direct UPI Payment (0% Extra Charge)',
    sub: 'QR code scan karein ya UPI ID copy karke PhonePe / GPay / Paytm se pay karein, fir WhatsApp par screenshot bhej dein.',
    upiLabel: 'UPI ID',
    nameLabel: 'Bank Name',
    copyBtn: 'Copy UPI ID',
    copiedBtn: 'Copied!',
    payAmount: 'Payable Amount',
    appLabel: 'Kis App Se Pay Karenge',
    saveQr: 'QR Save / Dekhein',
    showQr: 'QR Code Dekhein',
    hideQr: 'QR Band Karein',
    screenshotNote:
      'UTR number ki zarurat nahi — agle step me WhatsApp par seedha payment screenshot share karein!',
  },
};

interface UpiPreferenceBoxProps {
  selectedApp?: UpiAppOption;
  onSelectApp?: (app: UpiAppOption) => void;
  amountInr?: number;
  paymentConfig?: PaymentConfig;
  compact?: boolean;
}

export const UpiPreferenceBox: React.FC<UpiPreferenceBoxProps> = ({
  selectedApp = 'PhonePe',
  onSelectApp,
  amountInr,
  paymentConfig = DEFAULT_PAYMENT_CONFIG,
  compact = false,
}) => {
  const { lang } = useLanguage();
  const c = COPY[lang];
  const [copied, setCopied] = useState(false);
  const [compactQrOpen, setCompactQrOpen] = useState(false);

  const upiId = paymentConfig.upiId?.trim() || DEFAULT_PAYMENT_CONFIG.upiId;
  const payeeName = paymentConfig.payeeName?.trim() || DEFAULT_PAYMENT_CONFIG.payeeName;
  const qrUrl = paymentConfig.showQr ? paymentConfig.qrImageUrl?.trim() : '';
  const showQrCard = Boolean(qrUrl) && (!compact || compactQrOpen);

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

      {/* Scannable PhonePe / UPI ID & Copy Box */}
      <div className="mt-3 rounded-xl border border-[#DCD6C8] bg-[#F7F5EE] p-3 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#4A5951]">
              {c.upiLabel} • {payeeName}
            </p>
            <p className="mt-0.5 font-mono text-sm font-bold text-[#0C472D] select-all break-all">
              {upiId}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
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

      <p className="mt-2.5 rounded-lg bg-[#EDEAE0]/70 px-2.5 py-1.5 text-[11px] font-medium text-[#0C472D]">
        📸 {c.screenshotNote}
      </p>
    </div>
  );
};
