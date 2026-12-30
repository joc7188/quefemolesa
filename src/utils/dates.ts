import type { Locale } from '../types/events';

const TZ = 'Europe/Madrid';

const INTL_LOCALE: Record<Locale, string> = {
  ca: 'ca-ES',
  es: 'es-ES',
  en: 'en-GB', // European day-first clarity
};

export function formatEventDate(iso: string, locale: Locale): string {
  const date = new Date(iso);
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    timeZone: TZ,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(date);
}

export function formatEventTime(iso: string, locale: Locale): string {
  const date = new Date(iso);
  const formatted = new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    timeZone: TZ,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
  return locale === 'en' ? formatted : `${formatted} h`;
}

export function formatDayHeading(isoDateKey: string, locale: Locale): string {
  const date = new Date(`${isoDateKey}T12:00:00+01:00`);
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], {
    timeZone: TZ,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date);
}

export function toMadridDateKey(iso: string): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date(iso));
  const y = parts.find((p) => p.type === 'year')?.value;
  const m = parts.find((p) => p.type === 'month')?.value;
  const d = parts.find((p) => p.type === 'day')?.value;
  return `${y}-${m}-${d}`;
}

export function daysUntil(iso: string, now = new Date()): number {
  const targetKey = toMadridDateKey(iso);
  const todayKey = toMadridDateKey(now.toISOString());
  const t1 = new Date(`${todayKey}T00:00:00Z`).getTime();
  const t2 = new Date(`${targetKey}T00:00:00Z`).getTime();
  return Math.round((t2 - t1) / 86_400_000);
}
