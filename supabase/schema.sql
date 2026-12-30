-- QueFemOlesa.cat — Supabase / PostgreSQL Schema (v2.0)
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE EXTENSION IF NOT EXISTS unaccent;

CREATE TYPE publish_status AS ENUM ('draft', 'pending_review', 'published', 'archived');
CREATE TYPE session_status AS ENUM ('scheduled', 'cancelled', 'postponed', 'sold_out', 'last_tickets', 'venue_changed');
CREATE TYPE event_type AS ENUM ('single', 'multi_session', 'festival_program');

CREATE TABLE venues (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  lat DOUBLE PRECISION NOT NULL,
  lng DOUBLE PRECISION NOT NULL,
  transit_note TEXT,
  google_maps_url TEXT
);

CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  series_id TEXT,
  event_type event_type NOT NULL DEFAULT 'single',
  publish_status publish_status NOT NULL DEFAULT 'pending_review',
  category TEXT NOT NULL,
  age_range TEXT[] DEFAULT ARRAY['tots'],
  accessibility_tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  price_type TEXT NOT NULL CHECK (price_type IN ('free', 'paid', 'donation', 'unknown')),
  price_label TEXT,
  image_storage_path TEXT,
  image_hash TEXT,
  poster_aspect TEXT DEFAULT 'landscape',
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  external_id TEXT,
  confidence_score NUMERIC(3,2) DEFAULT 1.00,
  translations JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE event_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  venue_id TEXT REFERENCES venues(id),
  custom_location TEXT,
  rain_plan_venue TEXT,
  start_at TIMESTAMPTZ NOT NULL,
  end_at TIMESTAMPTZ,
  is_all_day BOOLEAN NOT NULL DEFAULT false,
  timezone TEXT NOT NULL DEFAULT 'Europe/Madrid',
  registration_opens_at TIMESTAMPTZ,
  registration_deadline TIMESTAMPTZ,
  ticket_url TEXT,
  status session_status NOT NULL DEFAULT 'scheduled',
  status_reason TEXT,
  rescheduled_to_id UUID REFERENCES event_sessions(id)
);

CREATE TABLE scrape_cache (
  url TEXT PRIMARY KEY,
  etag TEXT,
  last_modified TEXT,
  content_hash TEXT,
  last_checked_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE reminders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES event_sessions(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  locale TEXT NOT NULL DEFAULT 'ca',
  reminder_type TEXT NOT NULL CHECK (reminder_type IN ('event_48h', 'reg_deadline_48h', 'weekly_digest')),
  categories TEXT[],
  verified BOOLEAN NOT NULL DEFAULT false,
  unsubscribe_token TEXT NOT NULL DEFAULT encode(gen_random_bytes(24), 'hex'),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE reminder_deliveries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reminder_id UUID NOT NULL REFERENCES reminders(id) ON DELETE CASCADE,
  window_key TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('processing', 'sent', 'failed')),
  sent_at TIMESTAMPTZ,
  UNIQUE (reminder_id, window_key)
);

CREATE INDEX idx_sessions_start_at ON event_sessions (start_at) WHERE status != 'cancelled';
CREATE INDEX idx_events_status_cat ON events (publish_status, category);
CREATE INDEX idx_events_title_trgm ON events USING GIN ((translations->'ca'->>'title') gin_trgm_ops);
