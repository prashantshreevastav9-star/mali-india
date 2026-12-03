export interface ConsultationDay {
  iso: string;
  shortDay: string;
  dateNum: string;
  monthShort: string;
  fullLabel: string;
}

export const TIME_SLOTS = [
  'Morning 9–11 AM',
  'Afternoon 3–5 PM',
  'Evening 6–8 PM',
] as const;

export function getNextSevenDays(): ConsultationDay[] {
  const days: ConsultationDay[] = [];
  const base = new Date();

  for (let i = 0; i < 7; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);

    const shortDay =
      i === 0
        ? 'Today'
        : i === 1
          ? 'Tomorrow'
          : d.toLocaleDateString('en-IN', { weekday: 'short' });

    const dateNum = d.toLocaleDateString('en-IN', { day: '2-digit' });
    const monthShort = d.toLocaleDateString('en-IN', { month: 'short' });
    const fullLabel = `${shortDay}, ${dateNum} ${monthShort}`;
    const iso = d.toISOString().split('T')[0] ?? `${dateNum}-${monthShort}`;

    days.push({
      iso,
      shortDay,
      dateNum,
      monthShort,
      fullLabel,
    });
  }

  return days;
}
