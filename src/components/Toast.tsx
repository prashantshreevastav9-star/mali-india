import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_TEXT } from '../i18n/ui';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
  onAction?: () => void;
  actionLabel?: string;
  topRight?: boolean;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  onDismiss,
  onAction,
  actionLabel,
  topRight = false,
}) => {
  const { lang } = useLanguage();
  const resolvedLabel = actionLabel ?? UI_TEXT[lang].toast.viewCart;

  return (
    <div
      className={`pointer-events-none fixed z-[60] print:hidden ${
        topRight ? 'top-20 right-3 sm:right-5' : 'right-4 bottom-20 md:bottom-6'
      }`}
      aria-live="polite"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex items-center gap-3 rounded-full border border-[#013230]/30 bg-[#013230] py-2.5 pr-3 pl-3.5 text-xs text-[#F3EBDD]"
          >
            <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DF9D26] text-[#0D1B18]">
              <Check className="h-3 w-3" strokeWidth={2.5} />
            </span>
            <span className="font-medium">{message}</span>
            {onAction && (
              <button
                type="button"
                onClick={onAction}
                className="rounded-full bg-[#F3EBDD]/15 px-2.5 py-1 text-[11px] font-semibold text-[#F3EBDD] hover:bg-[#F3EBDD]/25"
              >
                {resolvedLabel}
              </button>
            )}
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss notification"
              className="rounded-full p-0.5 text-[#E9DEC9]/70 hover:text-white"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
