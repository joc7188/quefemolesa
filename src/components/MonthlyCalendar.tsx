import { useMemo, useState } from 'preact/hooks';
import type { Locale, OlesaEvent, EventSession, Venue } from '../types/events';
import { CATEGORY_META, UI_STRINGS, localizedPath } from '../i18n/translations';
import { formatDayHeading, formatEventTime, toMadridDateKey } from '../utils/dates';

interface Props {
  events: OlesaEvent[];
  venues: Record<string, Venue>;
  locale: Locale;
}

interface DaySessionItem {
  event: OlesaEvent;
  session: EventSession;
}

export default function MonthlyCalendar({ events, venues, locale }: Props) {
  const t = UI_STRINGS[locale];
  const [year, setYear] = useState(2027);
  const [month, setMonth] = useState(0); // 0 = Jan 2027 (initial view; user can switch to Dec 2026 or Feb/Mar 2027)
  const [selectedDayKey, setSelectedDayKey] = useState<string>('2027-01-03');

  const sessionsByDay = useMemo(() => {
    const map = new Map<string, DaySessionItem[]>();
    for (const ev of events) {
      for (const s of ev.sessions) {
        const key = toMadridDateKey(s.startAt);
        const list = map.get(key) ?? [];
        list.push({ event: ev, session: s });
        map.set(key, list);
      }
    }
    return map;
  }, [events]);

  const monthLabel = useMemo(() => {
    const loc = locale === 'ca' ? 'ca-ES' : locale === 'es' ? 'es-ES' : 'en-GB';
    return new Intl.DateTimeFormat(loc, { month: 'long', year: 'numeric' }).format(
      new Date(Date.UTC(year, month, 15))
    );
  }, [year, month, locale]);

  const weekdays = useMemo(() => {
    const loc = locale === 'ca' ? 'ca-ES' : locale === 'es' ? 'es-ES' : 'en-GB';
    // Monday-first week
    return [0, 1, 2, 3, 4, 5, 6].map((offset) =>
      new Intl.DateTimeFormat(loc, { weekday: 'short' }).format(new Date(Date.UTC(2027, 0, 4 + offset)))
    );
  }, [locale]);

  const calendarCells = useMemo(() => {
    const firstDay = new Date(Date.UTC(year, month, 1));
    const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    // Convert Sunday=0..Saturday=6 to Monday=0..Sunday=6
    const startOffset = (firstDay.getUTCDay() + 6) % 7;
    const cells: Array<{ day: number | null; key: string | null }> = [];
    for (let i = 0; i < startOffset; i++) cells.push({ day: null, key: null });
    for (let d = 1; d <= daysInMonth; d++) {
      const mm = String(month + 1).padStart(2, '0');
      const dd = String(d).padStart(2, '0');
      cells.push({ day: d, key: `${year}-${mm}-${dd}` });
    }
    return cells;
  }, [year, month]);

  const prevMonth = () => {
    if (month === 0) {
      setYear((y) => y - 1);
      setMonth(11);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (month === 11) {
      setYear((y) => y + 1);
      setMonth(0);
    } else {
      setMonth((m) => m + 1);
    }
  };

  const selectedItems = sessionsByDay.get(selectedDayKey) ?? [];

  return (
    <div class="grid gap-6 lg:grid-cols-3">
      <div class="lg:col-span-2 rounded-2xl border border-olive-200 bg-white p-4 sm:p-6 shadow-xs">
        <div class="flex items-center justify-between mb-4">
          <button
            type="button"
            onClick={prevMonth}
            class="rounded-lg border border-olive-200 px-3 py-1.5 text-sm font-bold text-olive-900 hover:bg-olive-50 cursor-pointer"
          >
            ←
          </button>
          <h2 class="font-display text-lg font-bold capitalize text-olive-900">{monthLabel}</h2>
          <button
            type="button"
            onClick={nextMonth}
            class="rounded-lg border border-olive-200 px-3 py-1.5 text-sm font-bold text-olive-900 hover:bg-olive-50 cursor-pointer"
          >
            →
          </button>
        </div>

        <div class="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-muted mb-2">
          {weekdays.map((w) => (
            <div key={w} class="py-1 uppercase">{w}</div>
          ))}
        </div>

        <div class="grid grid-cols-7 gap-1.5">
          {calendarCells.map((cell, idx) => {
            if (!cell.day || !cell.key) {
              return <div key={`empty-${idx}`} class="h-14 sm:h-16 rounded-xl bg-cream/40" />;
            }
            const items = sessionsByDay.get(cell.key) ?? [];
            const isSelected = selectedDayKey === cell.key;
            return (
              <button
                type="button"
                key={cell.key}
                onClick={() => setSelectedDayKey(cell.key!)}
                class={`h-14 sm:h-16 rounded-xl border p-1.5 flex flex-col items-center justify-between transition-all cursor-pointer ${
                  isSelected
                    ? 'border-olive-700 bg-olive-50 ring-2 ring-olive-500/30'
                    : items.length > 0
                      ? 'border-olive-200 bg-white hover:border-olive-400'
                      : 'border-olive-100/70 bg-white/70 text-muted'
                }`}
              >
                <span class={`text-xs font-bold ${isSelected ? 'text-olive-900' : ''}`}>
                  {cell.day}
                </span>
                <div class="flex flex-wrap justify-center gap-0.5">
                  {items.slice(0, 4).map((it) => (
                    <span
                      key={it.session.id}
                      class="text-[11px] leading-none"
                      title={it.event.translations[locale].title}
                    >
                      {CATEGORY_META[it.event.category].icon}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Day Panel */}
      <div class="rounded-2xl border border-olive-200 bg-white p-5 shadow-xs space-y-4">
        <h3 class="font-display text-lg font-bold text-olive-900 capitalize">
          {formatDayHeading(selectedDayKey, locale)}
        </h3>

        {selectedItems.length === 0 ? (
          <p class="text-sm text-muted py-6 text-center">{t.emptyGeneric}</p>
        ) : (
          <div class="space-y-3">
            {selectedItems.map(({ event, session }) => {
              const cat = CATEGORY_META[event.category];
              const venue = session.venueId ? venues[session.venueId] : undefined;
              return (
                <a
                  key={session.id}
                  href={localizedPath(locale, `/esdeveniment/${event.slug}`)}
                  class="block rounded-xl border border-olive-100 bg-cream/50 p-3.5 hover:border-olive-400 transition-colors"
                >
                  <div class="flex items-center justify-between text-xs mb-1">
                    <span class={`rounded-full px-2 py-0.5 font-semibold ${cat.bg} ${cat.color}`}>
                      {cat.icon} {cat.labels[locale]}
                    </span>
                    <span class="font-bold text-olive-800">{formatEventTime(session.startAt, locale)}</span>
                  </div>
                  <p class="font-display font-bold text-ink">{event.translations[locale].title}</p>
                  <p class="text-xs text-muted mt-1">📍 {venue ? venue.name : session.customLocation}</p>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
