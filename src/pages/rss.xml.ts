import type { APIRoute } from 'astro';
import { EVENTS } from '../data/events';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = () => {
  const items = EVENTS.map((ev) => {
    const tr = ev.translations.ca;
    const link = `https://quefemolesa.cat/esdeveniment/${ev.slug}`;
    const pubDate = new Date(ev.sessions[0].startAt).toUTCString();
    return `    <item>
      <title>${escapeXml(tr.title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(tr.summary)}</description>
    </item>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>QueFemOlesa.cat — Agenda d'Olesa de Montserrat</title>
    <link>https://quefemolesa.cat</link>
    <description>L'agenda visual d'esdeveniments i recordatoris d'Olesa de Montserrat</description>
    <language>ca</language>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
