export type Locale = 'ca' | 'es' | 'en';

export type CategoryId =
  | 'teatre'
  | 'esports'
  | 'musica'
  | 'familia'
  | 'cultura'
  | 'cinema'
  | 'llibres'
  | 'natura';

export type AgeRange = '0-3' | '4-8' | '9-12' | 'joves' | 'adults' | 'gent-gran' | 'tots';

export type AccessibilityTag = 'pmr' | 'lsc' | 'tea';

export type SessionStatus =
  | 'scheduled'
  | 'cancelled'
  | 'postponed'
  | 'sold_out'
  | 'last_tickets'
  | 'venue_changed';

export type EventType = 'single' | 'multi_session' | 'festival_program';

export interface Venue {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  transitNote: Record<Locale, string>;
  googleMapsUrl: string;
  appleMapsUrl: string;
}

export interface EventSession {
  id: string;
  venueId: string | null;
  customLocation?: string;
  rainPlanVenue?: string;
  startAt: string; // ISO 8601 with Europe/Madrid offset
  endAt?: string;
  isAllDay?: boolean;
  registrationOpensAt?: string;
  registrationDeadline?: string;
  ticketUrl?: string;
  status: SessionStatus;
  statusReason?: Record<Locale, string>;
}

export interface EventTranslation {
  title: string;
  summary: string;
  description: string;
}

export interface OlesaEvent {
  id: string;
  slug: string;
  seriesId?: string;
  eventType: EventType;
  category: CategoryId;
  ageRange: AgeRange[];
  accessibilityTags: AccessibilityTag[];
  priceType: 'free' | 'paid' | 'donation' | 'unknown';
  priceLabel: Record<Locale, string>;
  posterAspect: 'portrait' | 'landscape' | 'square';
  imageUrl?: string;
  featured?: boolean;
  sourceName: string;
  sourceUrl: string;
  translations: Record<Locale, EventTranslation>;
  sessions: EventSession[];
}
