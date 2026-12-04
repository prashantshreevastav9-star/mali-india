import React from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { UI_TEXT } from '../../i18n/ui';
import { BookingFlow } from '../BookingFlow';
import { ModalShell } from './ModalShell';

interface BookingModalProps {
  open: boolean;
  initialIssue?: string;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  open,
  initialIssue = '',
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
        doneButtonLabel={t.backHomeBtn}
        onDone={onClose}
      />
    </ModalShell>
  );
};
