# QueFemOlesa.cat 🫒

L'agenda visual d'esdeveniments i recordatoris d'**Olesa de Montserrat** (trilingüe: **Català / Español / English**), perquè ningú torni a arribar tard a una cursa, obra de teatre o festa del poble.

## Funcionalitats implementades (Fase 1)

- **Agenda visual mobile-first** amb cercador, píndoles ràpides (`Avui`, `Cap de setmana`, `Últims dies d'inscripció`, `Gratis`, `En família`) i 8 categories.
- **Agrupació multi-sessió** (*La Passió*, *Els Pastorets*, *Campament del Rei Melcior*) i estats en viu (`Últimes entrades`, `Exhaurit`, `Ajornat`, *Plan B per pluja*).
- **Calendari mensual interactiu** (`/calendari`) amb icones de categoria i vista del dia seleccionat.
- **Recordatoris sense registre:** descàrrega `.ics` (`TZID=Europe/Madrid`, doble `VALARM` 24h i 2h abans), **Google Calendar**, **Compartir per WhatsApp** i llista de favorits **"Els meus guardats"** (`localStorage`) amb exportació conjunta.
- **Directori i mapa d'espais** (`/espais`) amb indicacions de FGC / aparcament i propers actes.
- **Trilingüe natiu** (`ca`, `es`, `en`) amb `hreflang`, **Schema.org `Event` JSON-LD**, `/calendari.ics` suscribible i `/rss.xml`.
- **Esquema SQL** complet per a Supabase (`supabase/schema.sql`) preparat per a la Fase 2 (scraping amb IA, Cloudflare R2 i recordatoris per email/Telegram).

## Desenvolupament local

```bash
npm install
npm run dev
```

## Build de producció

```bash
npm run check
npm run build
```
