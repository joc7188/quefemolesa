import { useState, useEffect } from 'preact/hooks';
import type { Locale, OlesaEvent, Venue } from '../types/events';
import { CATEGORY_META, STATUS_LABELS, UI_STRINGS, localizedPath } from '../i18n/translations';
import { formatEventDate, formatEventTime } from '../utils/dates';
import { buildGoogleCalendarUrl, generateIcsCalendar } from '../utils/ics';

interface Props {
  event: OlesaEvent;
  venues: Record<string, Venue>;
  locale: Locale;
}

export default function EventReminderBar({ event, venues, locale }: Props) {
  const t = UI_STRINGS[locale];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [isSaved, setIsSaved] = useState(false);

  const session = event.sessions[selectedIdx] ?? event.sessions[0];
  const venue = session?.venueId ? venues[session.venueId] : undefined;

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('qfo_saved') || '[]');
      setIsSaved(Array.isArray(saved) && saved.includes(event.id));
    } catch {}
  }, [event.id]);

  const toggleSave = () => {
    try {
      const saved: string[] = JSON.parse(localStorage.getItem('qfo_saved') || '[]');
      const next = saved.includes(event.id)
        ? saved.filter((id) => id !== event.id)
        : [...saved, event.id];
      localStorage.setItem('qfo_saved', JSON.stringify(next));
      setIsSaved(next.includes(event.id));
      window.dispatchEvent(new CustomEvent('qfo-saved-changed'));
    } catch {}
  };

  const handleDownloadIcs = () => {
    if (!session) return;
    const content = generateIcsCalendar([{ event, session, venue }], locale, event.translations[locale].title);
    const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${event.slug}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!session) return null;

  const gcalUrl = buildGoogleCalendarUrl(event, session, venue, locale);
  const cat = CATEGORY_META[event.category];
  const detailUrl = `https://joc7188.github.io${localizedPath(locale, `/esdeveniment/${event.slug}`)}`;
  const whatsappText = encodeURIComponent(
    `${cat.icon} ${event.translations[locale].title}\n📅 ${formatEventDate(session.startAt, locale)} · ${formatEventTime(session.startAt, locale)}\n📍 ${venue ? venue.name : session.customLocation}\n💶 ${event.priceLabel[locale]}\n👉 ${detailUrl}`
  );

  return (
    <div class="space-y-5">
      {/* Multi-session selector */}
      {event.sessions.length > 1 && (
        <div class="rounded-2xl border border-olive-200 bg-olive-50/70 p-4">
          <p class="text-xs font-bold uppercase tracking-wider text-olive-800 mb-2.5">
            📅 {event.sessions.length} {t.sessionsCount}
          </p>
          <div class="flex flex-wrap gap-2">
            {event.sessions.map((s, idx) => (
              <button
                type="button"
                key={s.id}
                onClick={() => setSelectedIdx(idx)}
                class={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  idx === selectedIdx
                    ? 'border-olive-700 bg-olive-700 text-white shadow-xs'
                    : 'border-olive-200 bg-white text-ink hover:border-olive-400'
                }`}
              >
                {formatEventDate(s.startAt, locale)} · {formatEventTime(s.startAt, locale)}
                {s.status !== 'scheduled' && ` (${STATUS_LABELS[s.status][locale]})`}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Selected Session Details */}
      <div class="rounded-2xl border border-olive-200 bg-white p-5 shadow-xs space-y-3 text-sm">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-bold text-ink">
            🕒 {formatEventDate(session.startAt, locale)} · {session.isAllDay ? t.allDay : formatEventTime(session.startAt, locale)}
          </span>
          {session.status !== 'scheduled' && (
            <span class="rounded-full bg-terracotta-100 px-3 py-0.5 text-xs font-bold text-terracotta-600">
              {STATUS_LABELS[session.status][locale]}
              {session.statusReason ? ` — ${session.statusReason[locale]}` : ''}
            </span>
          )}
        </div>

        <div class="text-ink">
          📍 <strong>{venue ? venue.name : session.customLocation}</strong>
          {venue && <span class="text-muted"> — {venue.address}</span>}
        </div>

        {venue && (
          <div class="text-xs text-muted flex flex-wrap items-center gap-3">
            <span>🚆 {venue.transitNote[locale]}</span>
            <a href={venue.googleMapsUrl} target="_blank" rel="noopener noreferrer" class="font-bold text-olive-700 underline">
              {t.howToGet} (Google Maps) ↗
            </a>
          </div>
        )}

        {session.rainPlanVenue && (
          <div class="rounded-xl bg-sky-50 px-3 py-2 text-xs text-sky-900">
            ☔ <strong>{t.rainPlan}</strong> {session.rainPlanVenue}
          </div>
        )}

        {session.registrationDeadline && (
          <div class="rounded-xl bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">
            ⏳ {t.regDeadline} {formatEventDate(session.registrationDeadline, locale)} ({formatEventTime(session.registrationDeadline, locale)})
          </div>
        )}
      </div>

      {/* Action & Reminder Bar */}
      <div class="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={handleDownloadIcs}
          class="rounded-xl bg-olive-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-olive-900 transition-colors cursor-pointer"
        >
          🔔 {t.downloadIcs}
        </button>

        <a
          href={gcalUrl}
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-xl border border-olive-300 bg-white px-4 py-2.5 text-sm font-bold text-olive-900 hover:bg-olive-50 transition-colors"
        >
          📅 {t.addGoogleCal}
        </a>

        <a
          href={`https://wa.me/?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-900 hover:bg-emerald-100 transition-colors"
        >
          💬 {t.shareWhatsApp}
        </a>

        <button
          type="button"
          onClick={toggleSave}
          class={`rounded-xl border px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
            isSaved
              ? 'border-terracotta-500 bg-terracotta-50 text-terracotta-600'
              : 'border-olive-200 bg-white text-ink hover:bg-olive-50'
          }`}
        >
          {isSaved ? `❤️ ${t.savedFavorite}` : `🤍 ${t.saveFavorite}`}
        </button>

        {session.ticketUrl && (
          <a
            href={session.ticketUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="rounded-xl bg-terracotta-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-terracotta-600 transition-colors"
          >
            🎟️ {t.ticketsBtn} ↗
          </a>
        )}
      </div>
    </div>
  );
}
