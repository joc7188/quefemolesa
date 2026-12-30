import type { Locale, OlesaEvent, EventSession, Venue } from '../types/events';

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function toIcsLocal(iso: string): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(new Date(iso));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '00';
  return `${get('year')}${get('month')}${get('day')}T${get('hour')}${get('minute')}${get('second')}`;
}

function toIcsDate(iso: string): string {
  return toIcsLocal(iso).slice(0, 8);
}

function toIcsUtcStamp(date = new Date()): string {
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}

export function buildIcsEventBlock(
  event: OlesaEvent,
  session: EventSession,
  venue: Venue | undefined,
  locale: Locale
): string {
  const t = event.translations[locale];
  const locationText = venue
    ? `${venue.name}, ${venue.address}, Olesa de Montserrat`
    : session.customLocation || 'Olesa de Montserrat';

  const uid = `${event.id}-${session.id}@quefemolesa.cat`;
  const url = `https://quefemolesa.cat${locale === 'ca' ? '' : `/${locale}`}/esdeveniment/${event.slug}`;
  const description = `${t.summary}\\n\\n+Info: ${url}`;

  const lines: string[] = [
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${toIcsUtcStamp()}`,
  ];

  if (session.isAllDay) {
    lines.push(`DTSTART;VALUE=DATE:${toIcsDate(session.startAt)}`);
    if (session.endAt) {
      lines.push(`DTEND;VALUE=DATE:${toIcsDate(session.endAt)}`);
    }
  } else {
    lines.push(`DTSTART;TZID=Europe/Madrid:${toIcsLocal(session.startAt)}`);
    const endIso =
      session.endAt ??
      new Date(new Date(session.startAt).getTime() + 2 * 3600_000).toISOString();
    lines.push(`DTEND;TZID=Europe/Madrid:${toIcsLocal(endIso)}`);
  }

  lines.push(
    `SUMMARY:${escapeIcsText(t.title)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(locationText)}`,
    `URL:${url}`,
    'BEGIN:VALARM',
    'TRIGGER:-PT24H',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(t.title)}`,
    'END:VALARM',
    'BEGIN:VALARM',
    'TRIGGER:-PT2H',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(t.title)}`,
    'END:VALARM',
    'END:VEVENT'
  );

  return lines.join('\r\n');
}

export function generateIcsCalendar(
  items: Array<{ event: OlesaEvent; session: EventSession; venue?: Venue }>,
  locale: Locale,
  calName = 'QueFemOlesa.cat'
): string {
  const header = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//QueFemOlesa.cat//Agenda Olesa de Montserrat//CA',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeIcsText(calName)}`,
    'X-WR-TIMEZONE:Europe/Madrid',
    'REFRESH-INTERVAL;VALUE=DURATION:PT12H',
  ].join('\r\n');

  const body = items
    .map((item) => buildIcsEventBlock(item.event, item.session, item.venue, locale))
    .join('\r\n');

  return `${header}\r\n${body}\r\nEND:VCALENDAR\r\n`;
}

export function buildGoogleCalendarUrl(
  event: OlesaEvent,
  session: EventSession,
  venue: Venue | undefined,
  locale: Locale
): string {
  const t = event.translations[locale];
  const startUtc = new Date(session.startAt).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const endMs = session.endAt
    ? new Date(session.endAt).getTime()
    : new Date(session.startAt).getTime() + 2 * 3600_000;
  const endUtc = new Date(endMs).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const locationText = venue
    ? `${venue.name}, ${venue.address}, Olesa de Montserrat`
    : session.customLocation || 'Olesa de Montserrat';

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: t.title,
    dates: `${startUtc}/${endUtc}`,
    details: `${t.summary}\n\nhttps://quefemolesa.cat/esdeveniment/${event.slug}`,
    location: locationText,
    ctz: 'Europe/Madrid',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
