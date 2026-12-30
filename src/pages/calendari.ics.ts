import type { APIRoute } from 'astro';
import { EVENTS } from '../data/events';
import { VENUE_MAP } from '../data/venues';
import { generateIcsCalendar } from '../utils/ics';

export const GET: APIRoute = () => {
  const items = EVENTS.flatMap((event) =>
    event.sessions
      .filter((s) => s.status !== 'cancelled')
      .map((session) => ({
        event,
        session,
        venue: session.venueId ? VENUE_MAP[session.venueId] : undefined,
      }))
  );

  const ics = generateIcsCalendar(items, 'ca', "QueFemOlesa.cat — Agenda d'Olesa");
  return new Response(ics, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'inline; filename="quefemolesa.ics"',
    },
  });
};
