import React from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { UI_TEXT } from '../../i18n/ui';
import type { PaymentConfig } from '../../utils/api';
import { BookingFlow } from '../BookingFlow';
import { ModalShell } from './ModalShell';

interface BookingModalProps {
  open: boolean;
  initialIssue?: string;
  paymentConfig?: PaymentConfig;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  open,
  initialIssue = '',
  paymentConfig,
  onClose,
}) => {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].consult;

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={t.modalTitle}
      subtitle={t.modalSub}
    >
      <BookingFlow
        initialIssue={initialIssue}
        resetSignal={open}
        idPrefix="booking-modal"
        closeLabel={t.backHomeBtn}
        paymentConfig={paymentConfig}
        onClose={onClose}
      />
    </ModalShell>
  );
};
