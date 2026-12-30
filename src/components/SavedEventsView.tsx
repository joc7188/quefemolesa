import { useState, useEffect, useMemo } from 'preact/hooks';
import type { Locale, OlesaEvent, Venue } from '../types/events';
import { CATEGORY_META, UI_STRINGS, localizedPath } from '../i18n/translations';
import { formatEventDate, formatEventTime } from '../utils/dates';
import { generateIcsCalendar } from '../utils/ics';

interface Props {
  events: OlesaEvent[];
  venues: Record<string, Venue>;
  locale: Locale;
}

export default function SavedEventsView({ events, venues, locale }: Props) {
  const t = UI_STRINGS[locale];
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem('qfo_saved') || '[]');
      if (Array.isArray(raw)) setSavedIds(raw);
    } catch {}
  }, []);

  const savedEvents = useMemo(
    () => events.filter((ev) => savedIds.includes(ev.id)),
    [events, savedIds]
  );

  const removeId = (id: string) => {
    const next = savedIds.filter((x) => x !== id);
    setSavedIds(next);
    localStorage.setItem('qfo_saved', JSON.stringify(next));
    window.dispatchEvent(new CustomEvent('qfo-saved-changed'));
  };

  const exportAllIcs = () => {
    const items = savedEvents
      .map((ev) => {
        const s = ev.sessions[0];
        if (!s) return null;
        return { event: ev, session: s, venue: s.venueId ? venues[s.venueId] : undefined };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    if (items.length === 0) return;
    const ics = generateIcsCalendar(items, locale, 'QueFemOlesa - Guardats');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'quefemolesa-guardats.ics';
    a.click();
    URL.revokeObjectURL(url);
  };

  const shareAllWhatsApp = () => {
    const lines = savedEvents.map((ev) => {
      const s = ev.sessions[0];
      const cat = CATEGORY_META[ev.category];
      return `${cat.icon} *${ev.translations[locale].title}* (${formatEventDate(s.startAt, locale)} · ${formatEventTime(s.startAt, locale)})`;
    });
    const text = encodeURIComponent(`🫒 QueFemOlesa.cat:\n\n${lines.join('\n')}`);
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  if (savedEvents.length === 0) {
    return (
      <div class="rounded-2xl border border-dashed border-olive-300 bg-white p-10 text-center space-y-4">
        <p class="text-3xl">🤍</p>
        <p class="font-display text-lg font-bold text-ink">{t.savedEmpty}</p>
        <a
          href={localizedPath(locale, '/')}
          class="inline-block rounded-xl bg-olive-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-olive-900"
        >
          {t.navHome} →
        </a>
      </div>
    );
  }

  return (
    <div class="space-y-6">
      <div class="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={exportAllIcs}
          class="rounded-xl bg-olive-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-olive-900 cursor-pointer"
        >
          📅 {t.downloadAllIcs} ({savedEvents.length})
        </button>
        <button
          type="button"
          onClick={shareAllWhatsApp}
          class="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
        >
          💬 {t.shareListWhatsApp}
        </button>
      </div>

      <div class="space-y-3">
        {savedEvents.map((ev) => {
          const s = ev.sessions[0];
          const venue = s.venueId ? venues[s.venueId] : undefined;
          const cat = CATEGORY_META[ev.category];
          return (
            <div
              key={ev.id}
              class="flex items-center justify-between gap-4 rounded-2xl border border-olive-200 bg-white p-4 shadow-xs"
            >
              <a href={localizedPath(locale, `/esdeveniment/${ev.slug}`)} class="flex-1">
                <span class={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${cat.bg} ${cat.color}`}>
                  {cat.icon} {cat.labels[locale]}
                </span>
                <h3 class="mt-1 font-display text-lg font-bold text-ink">{ev.translations[locale].title}</h3>
                <p class="text-xs text-muted mt-1">
                  📅 {formatEventDate(s.startAt, locale)} · {formatEventTime(s.startAt, locale)} · 📍 {venue ? venue.name : s.customLocation}
                </p>
              </a>
              <button
                type="button"
                onClick={() => removeId(ev.id)}
                class="rounded-lg border border-olive-200 px-3 py-1.5 text-xs font-semibold text-muted hover:text-red-700 hover:border-red-200 cursor-pointer"
              >
                ✕
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
