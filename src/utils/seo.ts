import { MelbourneEvent } from '../types';

export const SITE_URL = 'https://radar.rayomedia.com.au';
export const DEFAULT_SEO_TITLE = 'Melbourne Event Radar | Verified Business, Tech & Industry Events';
export const DEFAULT_SEO_DESCRIPTION =
  'Discover verified business, technology, and industry conferences, expos, and networking events across Melbourne, Victoria. Curated by RAYO Media.';

function mapSchemaEventStatus(status: MelbourneEvent['status']): string {
  switch (status) {
    case 'Cancelled':
      return 'https://schema.org/EventCancelled';
    case 'Postponed':
      return 'https://schema.org/EventPostponed';
    default:
      return 'https://schema.org/EventScheduled';
  }
}

function buildEventSchemaObject(event: MelbourneEvent, includeContext: boolean): Record<string, unknown> {
  const canonicalEventUrl = `${SITE_URL}/?event=${encodeURIComponent(event.id)}`;
  const isHybrid = /hybrid|in-person and online/i.test(event.description);

  const schema: Record<string, unknown> = {
    ...(includeContext ? { '@context': 'https://schema.org' } : {}),
    '@type': 'Event',
    name: event.name,
    description: event.description,
    startDate: event.startDate,
    endDate: event.endDate || event.startDate,
    eventStatus: mapSchemaEventStatus(event.status),
    eventAttendanceMode: isHybrid
      ? 'https://schema.org/MixedEventAttendanceMode'
      : 'https://schema.org/OfflineEventAttendanceMode',
    url: canonicalEventUrl,
    sameAs: event.officialWebsite,
    location: {
      '@type': 'Place',
      name: event.venue,
      address: {
        '@type': 'PostalAddress',
        addressLocality: event.suburb || 'Melbourne',
        addressRegion: 'VIC',
        addressCountry: 'AU',
      },
    },
  };

  if (event.organiser) {
    schema.organizer = {
      '@type': 'Organization',
      name: event.organiser,
    };
  }

  return schema;
}

export function buildEventJsonLd(event: MelbourneEvent): Record<string, unknown> {
  return buildEventSchemaObject(event, true);
}

export function buildUpcomingEventsItemListJsonLd(upcomingEvents: MelbourneEvent[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Upcoming Melbourne Business, Tech & Industry Events',
    description: DEFAULT_SEO_DESCRIPTION,
    url: `${SITE_URL}/`,
    numberOfItems: upcomingEvents.length,
    itemListElement: upcomingEvents.map((event, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${SITE_URL}/?event=${encodeURIComponent(event.id)}`,
      item: buildEventSchemaObject(event, false),
    })),
  };
}

export function syncJsonLdScript(scriptId: string, data: Record<string, unknown> | null): void {
  if (typeof document === 'undefined') return;

  const existing = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!data) {
    if (existing) {
      existing.remove();
    }
    return;
  }

  const jsonString = JSON.stringify(data);
  if (existing) {
    existing.textContent = jsonString;
  } else {
    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.textContent = jsonString;
    document.head.appendChild(script);
  }
}

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export function syncDocumentMeta(activeEvent: MelbourneEvent | null): void {
  if (typeof document === 'undefined') return;

  const title = activeEvent
    ? `${activeEvent.name} | Melbourne Event Radar`
    : DEFAULT_SEO_TITLE;

  const description = activeEvent
    ? `${activeEvent.dateDisplay} at ${activeEvent.venue}. ${activeEvent.description}`.slice(0, 160)
    : DEFAULT_SEO_DESCRIPTION;

  const canonicalUrl = activeEvent
    ? `${SITE_URL}/?event=${encodeURIComponent(activeEvent.id)}`
    : `${SITE_URL}/`;

  document.title = title;

  setMetaContent('meta[name="description"]', description);
  setMetaContent('meta[property="og:title"]', title);
  setMetaContent('meta[property="og:description"]', description);
  setMetaContent('meta[property="og:url"]', canonicalUrl);
  setMetaContent('meta[name="twitter:title"]', title);
  setMetaContent('meta[name="twitter:description"]', description);

  const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.setAttribute('href', canonicalUrl);
  }
}
