import type { HangoutConfig } from '../data/hangout.config';

function toGoogleCalUtc(iso: string): string {
  return new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export function buildGoogleCalendarUrl(config: HangoutConfig): string {
  const start = toGoogleCalUtc(config.eventStartUtc);
  const end = toGoogleCalUtc(config.eventEndUtc);
  const title = `DonorMatch.ng: ${config.eventTitle}`;
  const location = config.googleMeetUrl
    ? config.googleMeetUrl
    : `Google Meet via ${config.canonicalPageUrl}`;
  const details = [
    `DonorMatch.ng ${config.eventTitle}`,
    config.eventTagline,
    config.googleMeetUrl
      ? `Join Google Meet: ${config.googleMeetUrl}`
      : `Enter the Official Google Meet Stage Portal at: ${config.canonicalPageUrl}`,
  ].join('\n\n');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${start}/${end}`,
    details,
    location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
