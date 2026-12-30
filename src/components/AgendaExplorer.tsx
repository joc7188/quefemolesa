import { useMemo, useState, useEffect } from 'preact/hooks';
import type { CategoryId, Locale, OlesaEvent, Venue } from '../types/events';
import { CATEGORY_META, STATUS_LABELS, UI_STRINGS, localizedPath } from '../i18n/translations';
import { daysUntil, formatDayHeading, formatEventDate, formatEventTime, toMadridDateKey } from '../utils/dates';
import { buildGoogleCalendarUrl, generateIcsCalendar } from '../utils/ics';

interface Props {
  events: OlesaEvent[];
  venues: Record<string, Venue>;
  locale: Locale;
}

type QuickFilter = 'all' | 'today' | 'weekend' | 'deadlines' | 'free' | 'family';

export default function AgendaExplorer({ events, venues, locale }: Props) {
  const t = UI_STRINGS[locale];
  const [query, setQuery] = useState('');
  const [quick, setQuick] = useState<QuickFilter>('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem('qfo_saved') || '[]');
      if (Array.isArray(raw)) setSavedIds(raw);
    } catch {}
  }, []);

  const toggleSave = (eventId: string, e: Event) => {
    e.preventDefault();
    e.stopPropagation();
    const next = savedIds.includes(eventId)
      ? savedIds.filter((id) => id !== eventId)
      : [...savedIds, eventId];
    setSavedIds(next);
    localStorage.setItem('qfo_saved', JSON.stringify(next));
    window.dispatchEvent(new CustomEvent('qfo-saved-changed'));
  };

  const downloadSingleIcs = (ev: OlesaEvent, e: Event) => {
    e.preventDefault();
    e.stopPropagation();
    const session = ev.sessions[0];
    if (!session) return;
    const venue = session.venueId ? venues[session.venueId] : undefined;
    const content = generateIcsCalendar([{ event: ev, session, venue }], locale, ev.translations[locale].title);
    const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${ev.slug}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const now = useMemo(() => new Date(), []);

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((ev) => {
      const tr = ev.translations[locale];
      const nextSession = ev.sessions[0];
      if (!nextSession) return false;

      if (selectedCategory !== 'all' && ev.category !== selectedCategory) return false;

      if (q) {
        const venueName = nextSession.venueId ? venues[nextSession.venueId]?.name ?? '' : '';
        const haystack = `${tr.title} ${tr.summary} ${venueName} ${ev.sourceName}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (quick === 'today') {
        const hasToday = ev.sessions.some((s) => daysUntil(s.startAt, now) === 0);
        if (!hasToday) return false;
      } else if (quick === 'weekend') {
        const hasWeekend = ev.sessions.some((s) => {
          const d = new Date(s.startAt);
          const diff = daysUntil(s.startAt, now);
          const day = d.getDay();
          return diff >= 0 && diff <= 6 && (day === 5 || day === 6 || day === 0);
        });
        if (!hasWeekend) return false;
      } else if (quick === 'deadlines') {
        const hasDeadline = ev.sessions.some((s) => {
          if (!s.registrationDeadline) return false;
          const d = daysUntil(s.registrationDeadline, now);
          return d >= 0 && d <= 7;
        });
        if (!hasDeadline) return false;
      } else if (quick === 'free') {
        if (ev.priceType !== 'free') return false;
      } else if (quick === 'family') {
        if (ev.category !== 'familia' && !ev.ageRange.includes('4-8') && !ev.ageRange.includes('0-3')) {
          return false;
        }
      }

      return true;
    });
  }, [events, query, quick, selectedCategory, locale, venues, now]);

  const featuredEvents = useMemo(
    () => events.filter((e) => e.featured).slice(0, 3),
    [events]
  );

  // Group filtered events by their next upcoming session date
  const groupedDays = useMemo(() => {
    const map = new Map<string, OlesaEvent[]>();
    const sorted = [...filteredEvents].sort(
      (a, b) => new Date(a.sessions[0].startAt).getTime() - new Date(b.sessions[0].startAt).getTime()
    );
    for (const ev of sorted) {
      const key = toMadridDateKey(ev.sessions[0].startAt);
      const list = map.get(key) ?? [];
      list.push(ev);
      map.set(key, list);
    }
    return Array.from(map.entries());
  }, [filteredEvents]);

  const renderBadge = (ev: OlesaEvent) => {
    const s = ev.sessions[0];
    if (s.status !== 'scheduled') {
      const statusColor =
        s.status === 'cancelled'
          ? 'bg-red-100 text-red-800'
          : s.status === 'last_tickets'
            ? 'bg-terracotta-100 text-terracotta-600'
            : 'bg-amber-100 text-amber-800';
      return (
        <span class={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${statusColor}`}>
          {STATUS_LABELS[s.status][locale]}
        </span>
      );
    }
    const d = daysUntil(s.startAt, now);
    if (d === 0) {
      return <span class="rounded-full bg-terracotta-500 px-2.5 py-0.5 text-[11px] font-bold text-white">{t.todayBadge}</span>;
    }
    if (d === 1) {
      return <span class="rounded-full bg-olive-700 px-2.5 py-0.5 text-[11px] font-bold text-white">{t.tomorrowBadge}</span>;
    }
    if (d > 1 && d <= 14) {
      return (
        <span class="rounded-full bg-olive-100 px-2.5 py-0.5 text-[11px] font-semibold text-olive-800">
          {t.inDaysPrefix} {d} {t.daysUnit}
        </span>
      );
    }
    return null;
  };

  return (
    <div class="space-y-8">
      {/* Search + Quick Pills */}
      <div class="rounded-2xl border border-olive-200/80 bg-white p-4 shadow-sm space-y-3">
        <div class="relative">
          <span class="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-muted">🔍</span>
          <input
            type="search"
            value={query}
            onInput={(e) => setQuery((e.target as HTMLInputElement).value)}
            placeholder={t.searchPlaceholder}
            class="w-full rounded-xl border border-olive-200 bg-cream/60 py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-muted focus:border-olive-500 focus:bg-white focus:outline-none"
          />
        </div>

        <div class="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {(
            [
              ['all', t.pillAll],
              ['today', t.pillToday],
              ['weekend', t.pillWeekend],
              ['deadlines', `⏳ ${t.pillDeadlines}`],
              ['free', `✨ ${t.pillFree}`],
              ['family', `👨‍👩‍👧 ${t.pillFamily}`],
            ] as [QuickFilter, string][]
          ).map(([key, label]) => (
            <button
              type="button"
              onClick={() => setQuick(key)}
              class={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                quick === key
                  ? 'bg-olive-700 text-white shadow-xs'
                  : 'bg-olive-50 text-olive-900 hover:bg-olive-100'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Categories */}
        <div class="flex gap-2 overflow-x-auto no-scrollbar pt-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            class={`shrink-0 rounded-lg border px-2.5 py-1 text-xs font-medium cursor-pointer ${
              selectedCategory === 'all'
                ? 'border-olive-700 bg-olive-50 text-olive-900 font-bold'
                : 'border-olive-100 bg-white text-muted hover:text-ink'
            }`}
          >
            {t.pillAll}
          </button>
          {(Object.keys(CATEGORY_META) as CategoryId[]).map((catId) => {
            const meta = CATEGORY_META[catId];
            return (
              <button
                type="button"
                onClick={() => setSelectedCategory(catId)}
                class={`shrink-0 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  selectedCategory === catId
                    ? 'border-olive-700 bg-olive-50 text-olive-900 font-bold'
                    : 'border-olive-100 bg-white text-muted hover:text-ink'
                }`}
              >
                {meta.icon} {meta.labels[locale]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured "No t'ho perdis" when no active filters */}
      {quick === 'all' && selectedCategory === 'all' && !query && featuredEvents.length > 0 && (
        <section>
          <h2 class="mb-3 font-display text-xl font-bold text-olive-900">✨ {t.featuredTitle}</h2>
          <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredEvents.map((ev) => {
              const cat = CATEGORY_META[ev.category];
              const s = ev.sessions[0];
              const venue = s.venueId ? venues[s.venueId] : undefined;
              const isSaved = savedIds.includes(ev.id);
              const detailUrl = localizedPath(locale, `/esdeveniment/${ev.slug}`);
              return (
                <a
                  href={detailUrl}
                  class="group flex flex-col justify-between rounded-2xl border border-olive-200/80 bg-white p-4 shadow-sm hover:border-olive-500 hover:shadow-md transition-all"
                >
                  <div>
                    <div class="flex items-center justify-between gap-2 mb-3">
                      <span class={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${cat.bg} ${cat.color}`}>
                        {cat.icon} {cat.labels[locale]}
                      </span>
                      {renderBadge(ev)}
                    </div>
                    <h3 class="font-display text-lg font-bold text-ink group-hover:text-olive-700 transition-colors">
                      {ev.translations[locale].title}
                    </h3>
                    <p class="mt-1.5 text-sm text-muted line-clamp-2">{ev.translations[locale].summary}</p>
                  </div>

                  <div class="mt-4 pt-3 border-t border-olive-100 space-y-2 text-xs">
                    <div class="flex items-center justify-between text-ink font-medium">
                      <span>
                        📅 {ev.sessions.length > 1 ? `${t.nextSession} ` : ''}
                        {formatEventDate(s.startAt, locale)} · {formatEventTime(s.startAt, locale)}
                      </span>
                      {ev.sessions.length > 1 && (
                        <span class="rounded bg-olive-50 px-1.5 py-0.5 text-[11px] font-bold text-olive-800">
                          {ev.sessions.length} {t.sessionsCount}
                        </span>
                      )}
                    </div>
                    <div class="flex items-center justify-between text-muted">
                      <span class="truncate">📍 {venue ? venue.name : s.customLocation}</span>
                      <span class="shrink-0 font-semibold text-olive-800">{ev.priceLabel[locale]}</span>
                    </div>
                    <div class="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={(e) => downloadSingleIcs(ev, e)}
                        class="flex-1 rounded-lg bg-olive-50 py-1.5 text-center font-semibold text-olive-900 hover:bg-olive-100 cursor-pointer"
                      >
                        🔔 {t.remindMe}
                      </button>
                      <button
                        type="button"
                        onClick={(e) => toggleSave(ev.id, e)}
                        class={`rounded-lg border px-2.5 py-1.5 font-semibold cursor-pointer ${
                          isSaved
                            ? 'border-terracotta-500 bg-terracotta-50 text-terracotta-600'
                            : 'border-olive-200 text-muted hover:text-ink'
                        }`}
                        aria-label={t.saveFavorite}
                      >
                        {isSaved ? '❤️' : '🤍'}
                      </button>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      )}

      {/* Chronological Feed */}
      <section>
        <h2 class="mb-4 font-display text-xl font-bold text-olive-900">📅 {t.upcomingTitle}</h2>

        {groupedDays.length === 0 ? (
          <div class="rounded-2xl border border-dashed border-olive-300 bg-white p-8 text-center">
            <p class="font-display text-lg font-bold text-ink">
              {quick === 'today' ? t.emptyTodayTitle : t.emptyGeneric}
            </p>
            <div class="mt-4 flex justify-center gap-3">
              {quick === 'today' ? (
                <button
                  type="button"
                  onClick={() => setQuick('weekend')}
                  class="rounded-xl bg-terracotta-500 px-4 py-2 text-sm font-bold text-white hover:bg-terracotta-600 cursor-pointer"
                >
                  {t.emptyTodayCta} 👉
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setQuick('all');
                    setSelectedCategory('all');
                    setQuery('');
                  }}
                  class="rounded-xl bg-olive-700 px-4 py-2 text-sm font-bold text-white hover:bg-olive-900 cursor-pointer"
                >
                  {t.resetFilters}
                </button>
              )}
            </div>
          </div>
        ) : (
          <div class="space-y-6">
            {groupedDays.map(([dayKey, dayEvents]) => (
              <div key={dayKey}>
                <h3 class="mb-2.5 text-sm font-bold uppercase tracking-wider text-olive-700 capitalize">
                  {formatDayHeading(dayKey, locale)}
                </h3>
                <div class="space-y-3">
                  {dayEvents.map((ev) => {
                    const cat = CATEGORY_META[ev.category];
                    const s = ev.sessions[0];
                    const venue = s.venueId ? venues[s.venueId] : undefined;
                    const isSaved = savedIds.includes(ev.id);
                    const detailUrl = localizedPath(locale, `/esdeveniment/${ev.slug}`);
                    const whatsappText = encodeURIComponent(
                      `${cat.icon} ${ev.translations[locale].title} · ${venue ? venue.name : s.customLocation} · ${formatEventDate(s.startAt, locale)} ${formatEventTime(s.startAt, locale)} 👉 https://joc7188.github.io${detailUrl}`
                    );
                    const gcalUrl = buildGoogleCalendarUrl(ev, s, venue, locale);

                    return (
                      <a
                        href={detailUrl}
                        class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-olive-200/80 bg-white p-4 shadow-xs hover:border-olive-500 hover:shadow-sm transition-all"
                      >
                        <div class="space-y-1.5 flex-1">
                          <div class="flex flex-wrap items-center gap-2">
                            <span class={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${cat.bg} ${cat.color}`}>
                              {cat.icon} {cat.labels[locale]}
                            </span>
                            {renderBadge(ev)}
                            {ev.sessions.length > 1 && (
                              <span class="rounded-full bg-olive-50 px-2 py-0.5 text-[11px] font-bold text-olive-800">
                                {ev.sessions.length} {t.sessionsCount}
                              </span>
                            )}
                            {s.registrationDeadline && (
                              <span class="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                                ⏳ {t.regDeadline} {formatEventDate(s.registrationDeadline, locale)}
                              </span>
                            )}
                          </div>

                          <h4 class="font-display text-lg font-bold text-ink">
                            {ev.translations[locale].title}
                          </h4>
                          <p class="text-sm text-muted">{ev.translations[locale].summary}</p>

                          <div class="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs font-medium text-ink">
                            <span>🕒 {s.isAllDay ? t.allDay : formatEventTime(s.startAt, locale)}</span>
                            <span>📍 {venue ? venue.name : s.customLocation}</span>
                            <span class="text-olive-800 font-semibold">💶 {ev.priceLabel[locale]}</span>
                          </div>
                        </div>

                        <div class="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
                          <div class="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={(e) => downloadSingleIcs(ev, e)}
                              class="rounded-lg bg-olive-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-olive-900 cursor-pointer"
                            >
                              🔔 .ics
                            </button>
                            <a
                              href={gcalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              class="rounded-lg border border-olive-200 px-2.5 py-1.5 text-xs font-semibold text-olive-900 hover:bg-olive-50"
                            >
                              Google
                            </a>
                            <a
                              href={`https://wa.me/?text=${whatsappText}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              class="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                              title={t.shareWhatsApp}
                            >
                              WhatsApp
                            </a>
                            <button
                              type="button"
                              onClick={(e) => toggleSave(ev.id, e)}
                              class={`rounded-lg border px-2.5 py-1.5 text-xs cursor-pointer ${
                                isSaved
                                  ? 'border-terracotta-500 bg-terracotta-50 text-terracotta-600'
                                  : 'border-olive-200 text-muted hover:text-ink'
                              }`}
                              aria-label={t.saveFavorite}
                            >
                              {isSaved ? '❤️' : '🤍'}
                            </button>
                          </div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
