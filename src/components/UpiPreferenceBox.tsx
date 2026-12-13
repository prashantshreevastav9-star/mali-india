import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, ExternalLink, QrCode, Smartphone } from 'lucide-react';
import { useLanguage, type Language } from '../i18n/LanguageContext';
import { DEFAULT_PAYMENT_CONFIG, type PaymentConfig } from '../utils/api';
import { formatINR } from '../utils/format';
import {
  buildQrSvgPath,
  buildUpiPayUri,
  downloadUpiQrPng,
  generateQrMatrix,
} from '../utils/qrCode';

export type UpiAppOption = 'PhonePe' | 'GPay' | 'Paytm' | 'Any UPI';

const UPI_APPS: UpiAppOption[] = ['PhonePe', 'GPay', 'Paytm', 'Any UPI'];

function sanitizeSafeQrUrl(raw?: string): string {
  const val = raw?.trim() ?? '';
  if (!val || val.startsWith('//')) return '';
  if (val.startsWith('./')) return `/${val.slice(2)}`;
  if (val.startsWith('/')) return val;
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
    copyAmtPrefix: string;
    copiedAmtBtn: string;
    openAppBtn: string;
    tipUnder2k: string;
    tipOver2k: string;
    payAmount: string;
    autoFilledBadge: string;
    saveDynamicQr: string;
    qrSavedFlash: string;
    useStaticQr: string;
    useDynamicQr: string;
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
    sub: 'Scan Auto-Amount QR, Save Bill QR for PhonePe/GPay gallery, or Copy UPI ID + Amount — then share screenshot on WhatsApp.',
    upiLabel: 'UPI ID',
    nameLabel: 'Account Name',
    copyBtn: 'Copy UPI ID',
    copiedBtn: 'Copied!',
    copyAmtPrefix: 'Copy',
    copiedAmtBtn: 'Amount Copied!',
    openAppBtn: 'Open UPI App',
    tipUnder2k:
      'Scan Bill QR or Save Bill QR → PhonePe/GPay Gallery Scan to auto-fill exact bill amount. If your UPI app blocks the web button, QR & Copy work 100%.',
    tipOver2k:
      'Orders above ₹2,000: UPI apps cap gallery QR scans at ₹2,000. Use Copy UPI ID + Copy Amount to pay in 10 seconds, or scan QR from another screen.',
    payAmount: 'Amount to Pay',
    autoFilledBadge: 'Amount Auto-Filled in QR',
    saveDynamicQr: 'Save Bill QR (PNG)',
    qrSavedFlash: 'Bill QR Saved!',
    useStaticQr: 'View PhonePe Original QR',
    useDynamicQr: 'Back to Auto-Amount QR',
    appLabel: 'Paying via',
    utrLabel: 'UPI UTR / Transaction Ref (Optional)',
    utrPh: 'e.g. 432198765432 (if already paid)',
    saveQr: 'Save / View QR',
    showQr: 'Show Bill QR',
    hideQr: 'Hide Bill QR',
    screenshotNote:
      'Already paid? Paste your 12-digit UTR above or share screenshot on WhatsApp in the next step!',
  },
  hi: {
    title: 'सीधा UPI भुगतान (0% अतिरिक्त शुल्क)',
    sub: 'Auto-Amount QR स्कैन करें, गैलरी से पे करने के लिए Save Bill QR दबाएं, या UPI ID + राशि कॉपी करें और WhatsApp पर स्क्रीनशॉट भेजें।',
    upiLabel: 'UPI ID',
    nameLabel: 'खाता नाम',
    copyBtn: 'UPI कॉपी करें',
    copiedBtn: 'कॉपी हो गया!',
    copyAmtPrefix: 'कॉपी',
    copiedAmtBtn: 'राशि कॉपी हुई!',
    openAppBtn: 'UPI ऐप खोलें',
    tipUnder2k:
      'Bill QR स्कैन करें (या Save Bill QR → PhonePe/GPay गैलरी से स्कैन करें) तो पूरी राशि अपने-आप भर जाएगी। सीधा ऐप बटन ब्लॉक हो तो QR/कॉपी 100% काम करता है।',
    tipOver2k:
      '₹2,000 से बड़ा ऑर्डर: फोन गैलरी QR की सीमा ₹2,000 है। Copy UPI ID + Copy राशि दबाकर पे करें या दूसरे फोन/लैपटॉप से QR स्कैन करें।',
    payAmount: 'कुल राशि',
    autoFilledBadge: 'QR में राशि पहले से भरी है',
    saveDynamicQr: 'Bill QR सेव करें (PNG)',
    qrSavedFlash: 'QR सेव हो गया!',
    useStaticQr: 'PhonePe का मूल QR देखें',
    useDynamicQr: 'Auto-Amount QR पर जाएं',
    appLabel: 'किस ऐप से पे करेंगे',
    utrLabel: 'UPI UTR / ट्रांज़ैक्शन नंबर (वैकल्पिक)',
    utrPh: 'जैसे 432198765432 (यदि पेमेंट हो चुका हो)',
    saveQr: 'QR डाउनलोड / देखें',
    showQr: 'Bill QR देखें',
    hideQr: 'Bill QR छिपाएं',
    screenshotNote:
      'पेमेंट कर दिया हो तो ऊपर UTR डालें या अगले चरण में WhatsApp पर स्क्रीनशॉट भेज दें!',
  },
  hinglish: {
    title: 'Direct UPI Payment (0% Extra Charge)',
    sub: 'Auto-Amount QR scan karein, Save Bill QR se gallery me pay karein, ya UPI ID + Amount copy karke payment screenshot WhatsApp par bhejein.',
    upiLabel: 'UPI ID',
    nameLabel: 'Bank Name',
    copyBtn: 'Copy UPI ID',
    copiedBtn: 'Copied!',
    copyAmtPrefix: 'Copy',
    copiedAmtBtn: 'Amount Copied!',
    openAppBtn: 'UPI App Kholein',
    tipUnder2k:
      'Bill QR scan karein ya Save Bill QR → PhonePe/GPay Gallery se scan karein — exact bill amount auto-fill hoga! Agar app web button block kare to QR aur Copy 100% chalta hai.',
    tipOver2k:
      '₹2,000+ Order: Phone gallery QR upload par ₹2,000 ki limit hoti hai. Copy UPI ID + Copy Amount se turant pay karein ya dusre phone/laptop se scan karein.',
    payAmount: 'Payable Amount',
    autoFilledBadge: 'QR Me Exact Amount Auto-Filled Hai',
    saveDynamicQr: 'Save Bill QR (PNG)',
    qrSavedFlash: 'QR Saved!',
    useStaticQr: 'Original PhonePe QR Dekhein',
    useDynamicQr: 'Auto-Amount QR Par Jayein',
    appLabel: 'Kis App Se Pay Karenge',
    utrLabel: 'UPI UTR / Transaction Ref (Optional)',
    utrPh: 'jaise 432198765432 (agar abhi pay kar diya ho)',
    saveQr: 'QR Save / Dekhein',
    showQr: 'Bill QR Dekhein',
    hideQr: 'Bill QR Band Karein',
    screenshotNote:
      'Payment kar diya ho to upar optional UTR daalein ya agle step me WhatsApp par screenshot bhej dein!',
  },
};

interface UpiPreferenceBoxProps {
  selectedApp?: UpiAppOption;
  onSelectApp?: (app: UpiAppOption) => void;
  amountInr?: number;
  transactionNote?: string;
  transactionRef?: string;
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
  transactionRef,
  utrValue,
  onUtrChange,
  paymentConfig = DEFAULT_PAYMENT_CONFIG,
  compact = false,
}) => {
  const { lang } = useLanguage();
  const c = COPY[lang];
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [copiedAmt, setCopiedAmt] = useState(false);
  const [qrSavedFlash, setQrSavedFlash] = useState(false);
  const [useStaticQr, setUseStaticQr] = useState(false);
  const [compactQrOpen, setCompactQrOpen] = useState(() =>
    typeof amountInr === 'number' && amountInr > 0
  );

  const upiId = paymentConfig.upiId?.trim() || DEFAULT_PAYMENT_CONFIG.upiId;
  const payeeName = paymentConfig.payeeName?.trim() || DEFAULT_PAYMENT_CONFIG.payeeName;
  const staticQrUrl = sanitizeSafeQrUrl(paymentConfig.qrImageUrl);
  const hasAmount = typeof amountInr === 'number' && amountInr > 0;

  const upiDeepLink = useMemo(
    () =>
      buildUpiPayUri({
        upiId,
        payeeName,
        amountInr,
        transactionNote,
        transactionRef,
      }),
    [upiId, payeeName, amountInr, transactionNote, transactionRef]
  );

  const dynamicQr = useMemo(() => {
    if (!hasAmount || !paymentConfig.showQr) return null;
    const matrix = generateQrMatrix(upiDeepLink);
    return {
      size: matrix.size,
      path: buildQrSvgPath(matrix),
    };
  }, [hasAmount, paymentConfig.showQr, upiDeepLink]);

  const canShowDynamicQr = Boolean(dynamicQr) && !useStaticQr;
  const canShowStaticQr = Boolean(staticQrUrl) && (!dynamicQr || useStaticQr);
  const showQrCard =
    paymentConfig.showQr &&
    (canShowDynamicQr || canShowStaticQr) &&
    (!compact || compactQrOpen);

  const copyToClipboard = (text: string, onDone: () => void) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(text).catch(() => {});
    }
    onDone();
  };

  const handleCopyUpi = () => {
    copyToClipboard(upiId, () => {
      setCopiedUpi(true);
      window.setTimeout(() => setCopiedUpi(false), 2200);
    });
  };

  const handleCopyAmount = () => {
    if (!hasAmount || amountInr === undefined) return;
    const cleanAmt = amountInr.toFixed(2).replace(/\.00$/, '');
    copyToClipboard(cleanAmt, () => {
      setCopiedAmt(true);
      window.setTimeout(() => setCopiedAmt(false), 2200);
    });
  };

  const handleDownloadBillQr = () => {
    const ok = downloadUpiQrPng({
      upiUri: upiDeepLink,
      upiId,
      payeeName,
      amountInr,
      transactionNote,
    });
    if (ok) {
      setQrSavedFlash(true);
      window.setTimeout(() => setQrSavedFlash(false), 2400);
    }
  };

  const isOverGalleryLimit = hasAmount && (amountInr ?? 0) > 2000;

  return (
    <div className="rounded-2xl border border-[#DF9D26]/55 bg-[#FFFDF8] p-3.5 sm:p-4 text-xs text-left">
      {/* Header + Amount Pill */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-semibold text-[#0C472D]">
          <QrCode className="h-4 w-4 text-[#DF9D26]" strokeWidth={1.8} />
          <span>{c.title}</span>
        </div>
        {hasAmount && amountInr !== undefined && (
          <span className="rounded-full bg-[#0C472D] px-3 py-0.5 font-serif text-sm font-semibold text-[#DF9D26]">
            {c.payAmount}: {formatINR(amountInr)}
          </span>
        )}
      </div>

      {!compact && <p className="mt-1.5 text-[11px] leading-relaxed text-[#4A5951]">{c.sub}</p>}

      {/* Scannable Live Auto-Amount QR, Copy ID & Amount, + Open UPI App Box */}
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
            <button
              type="button"
              onClick={handleCopyUpi}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                copiedUpi
                  ? 'bg-[#0C472D] text-[#DF9D26]'
                  : 'bg-[#0C472D] text-[#F7F5EE] hover:bg-[#083521]'
              }`}
            >
              {copiedUpi ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedUpi ? c.copiedBtn : c.copyBtn}</span>
            </button>

            {hasAmount && amountInr !== undefined && (
              <button
                type="button"
                onClick={handleCopyAmount}
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                  copiedAmt
                    ? 'border-[#0C472D] bg-[#0C472D] text-[#DF9D26]'
                    : 'border-[#0C472D] bg-[#FFFDF8] text-[#0C472D] hover:bg-[#EDEAE0]'
                }`}
              >
                {copiedAmt ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>
                  {copiedAmt ? c.copiedAmtBtn : `${c.copyAmtPrefix} ${formatINR(amountInr)}`}
                </span>
              </button>
            )}

            {hasAmount && (
              <a
                href={upiDeepLink}
                className="inline-flex items-center gap-1 rounded-full border border-[#DCD6C8] bg-[#FFFDF8] px-3 py-1.5 text-[11px] font-semibold text-[#0C472D] hover:border-[#0C472D] transition-colors"
              >
                <ExternalLink className="h-3 w-3 text-[#DF9D26]" />
                <span>{c.openAppBtn}</span>
              </a>
            )}

            {compact && paymentConfig.showQr && (dynamicQr || staticQrUrl) && (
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

        {hasAmount && (
          <p
            className={`rounded-lg px-2.5 py-1.5 text-[10.5px] leading-snug ${
              isOverGalleryLimit
                ? 'border border-[#DF9D26]/50 bg-[#DF9D26]/12 font-medium text-[#1C2621]'
                : 'text-[#4A5951]'
            }`}
          >
            {isOverGalleryLimit ? c.tipOver2k : c.tipUnder2k}
          </p>
        )}

        {/* Live Auto-Filled Amount Dynamic QR OR Original PhonePe QR */}
        {showQrCard && (
          <div className="mt-2 flex flex-col items-center rounded-xl border border-[#DCD6C8] bg-[#1C2621] p-3 text-center">
            {canShowDynamicQr && dynamicQr && (
              <>
                <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-[#DF9D26]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#DF9D26]">
                  <Check className="h-3 w-3" />
                  <span>
                    {c.autoFilledBadge}
                    {amountInr !== undefined ? ` • ${formatINR(amountInr)}` : ''}
                  </span>
                </span>
                <div className="rounded-xl bg-white p-2.5 shadow-md">
                  <svg
                    role="img"
                    aria-label={`UPI Payment QR for ${formatINR(amountInr ?? 0)}`}
                    viewBox={`-4 -4 ${dynamicQr.size + 8} ${dynamicQr.size + 8}`}
                    className={compact ? 'h-36 w-36' : 'h-44 w-44 sm:h-48 sm:w-48'}
                    shapeRendering="crispEdges"
                  >
                    <rect
                      x={-4}
                      y={-4}
                      width={dynamicQr.size + 8}
                      height={dynamicQr.size + 8}
                      fill="#FFFFFF"
                    />
                    <path d={dynamicQr.path} fill="#000000" />
                  </svg>
                </div>
                <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3 text-[11px]">
                  <button
                    type="button"
                    onClick={handleDownloadBillQr}
                    className="inline-flex items-center gap-1 rounded-full bg-[#DF9D26] px-3 py-1 font-semibold text-[#1C2621] hover:bg-[#c88a1e]"
                  >
                    {qrSavedFlash ? (
                      <Check className="h-3 w-3" />
                    ) : (
                      <Download className="h-3 w-3" />
                    )}
                    <span>{qrSavedFlash ? c.qrSavedFlash : c.saveDynamicQr}</span>
                  </button>
                  {staticQrUrl && (
                    <button
                      type="button"
                      onClick={() => setUseStaticQr(true)}
                      className="text-[10.5px] font-medium text-[#EDEAE0]/80 underline hover:text-[#DF9D26]"
                    >
                      {c.useStaticQr}
                    </button>
                  )}
                </div>
              </>
            )}

            {canShowStaticQr && staticQrUrl && (
              <>
                <img
                  src={staticQrUrl}
                  alt={`Mali India UPI QR - ${payeeName}`}
                  loading="lazy"
                  className="w-44 sm:w-48 rounded-lg object-contain shadow-md"
                />
                <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-[11px]">
                  <span className="font-semibold text-[#F7F5EE]">{payeeName}</span>
                  <a
                    href={staticQrUrl}
                    download="Mali-India-UPI-QR.jpg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#DF9D26] hover:underline"
                  >
                    <Download className="h-3 w-3" />
                    <span>{c.saveQr}</span>
                  </a>
                  {dynamicQr && (
                    <button
                      type="button"
                      onClick={() => setUseStaticQr(false)}
                      className="text-[10.5px] font-medium text-[#EDEAE0]/80 underline hover:text-[#DF9D26]"
                    >
                      {c.useDynamicQr}
                    </button>
                  )}
                </div>
              </>
            )}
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
