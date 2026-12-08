export type DatesLang = 'en' | 'hi' | 'hinglish';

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

const IST_OFFSET_MS = 330 * 60 * 1000;

/**
 * Last bookable minute of the day (IST) for each 2-hour window
 * so a 15-minute call can still fit comfortably before the window ends.
 */
const SLOT_CUTOFF_IST_MINUTES: Record<(typeof TIME_SLOTS)[number], number> = {
  'Morning 9–11 AM': 10 * 60 + 45,
  'Afternoon 3–5 PM': 16 * 60 + 45,
  'Evening 6–8 PM': 19 * 60 + 45,
};

function getIstClock(nowMs = Date.now()) {
  const ist = new Date(nowMs + IST_OFFSET_MS);
  return {
    year: ist.getUTCFullYear(),
    month: ist.getUTCMonth(),
    day: ist.getUTCDate(),
    minutesOfDay: ist.getUTCHours() * 60 + ist.getUTCMinutes(),
  };
}

function formatUtcDateIso(dUtc: Date): string {
  const y = dUtc.getUTCFullYear();
  const m = String(dUtc.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dUtc.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getIstDateIso(offsetDays = 0, nowMs = Date.now()): string {
  const { year, month, day } = getIstClock(nowMs);
  return formatUtcDateIso(new Date(Date.UTC(year, month, day + offsetDays)));
}

export function isSlotPassedForDate(
  dateIso: string,
  timeSlot: string,
  nowMs = Date.now()
): boolean {
  const { year, month, day, minutesOfDay } = getIstClock(nowMs);
  const todayIso = formatUtcDateIso(new Date(Date.UTC(year, month, day)));
  if (dateIso < todayIso) return true;
  if (dateIso > todayIso) return false;

  const cutoff = SLOT_CUTOFF_IST_MINUTES[timeSlot as (typeof TIME_SLOTS)[number]];
  if (typeof cutoff !== 'number') return false;
  return minutesOfDay >= cutoff;
}

export function getNextSevenDays(lang: DatesLang = 'en', nowMs = Date.now()): ConsultationDay[] {
  const days: ConsultationDay[] = [];
  const { year, month, day } = getIstClock(nowMs);
  const locale = lang === 'hi' ? 'hi-IN' : 'en-IN';

  for (let i = 0; i < 7; i++) {
    const dUtc = new Date(Date.UTC(year, month, day + i));

    const shortDay =
      i === 0
        ? lang === 'hi'
          ? 'आज'
          : lang === 'hinglish'
            ? 'Aaj'
            : 'Today'
        : i === 1
          ? lang === 'hi'
            ? 'कल'
            : lang === 'hinglish'
              ? 'Kal'
              : 'Tomorrow'
          : dUtc.toLocaleDateString(locale, { weekday: 'short', timeZone: 'UTC' });

    const dateNum = String(dUtc.getUTCDate()).padStart(2, '0');
    const monthShort = dUtc.toLocaleDateString(locale, { month: 'short', timeZone: 'UTC' });
    const fullLabel = `${shortDay}, ${dateNum} ${monthShort}`;
    const iso = formatUtcDateIso(dUtc);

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
