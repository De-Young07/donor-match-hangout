import fs from 'node:fs/promises';
import path from 'node:path';
import { HANGOUT_CONFIG } from '../src/data/hangout.config';

function toIcsUtc(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) {
    throw new Error(`Invalid ISO timestamp in hangout.config.ts: ${iso}`);
  }
  return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(input: string): string {
  return input
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

async function syncIcsFile(root: string): Promise<void> {
  const dtStart = toIcsUtc(HANGOUT_CONFIG.eventStartUtc);
  const dtEnd = toIcsUtc(HANGOUT_CONFIG.eventEndUtc);
  const dtStamp = toIcsUtc(new Date().toISOString());

  const locationLine = HANGOUT_CONFIG.googleMeetUrl
    ? `Google Meet (${HANGOUT_CONFIG.googleMeetUrl})`
    : `Google Meet Stage via ${HANGOUT_CONFIG.canonicalPageUrl}`;

  const descParts = [
    `DonorMatch.ng ${HANGOUT_CONFIG.eventTitle}`,
    HANGOUT_CONFIG.eventTagline,
    HANGOUT_CONFIG.googleMeetUrl
      ? `Join Direct on Google Meet: ${HANGOUT_CONFIG.googleMeetUrl}`
      : `Access the Live Google Meet Stage Portal at: ${HANGOUT_CONFIG.canonicalPageUrl}`,
  ];

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//DonorMatch.ng//Hangout & Awards 2026//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:hangout-awards-2026@donormatch.ng',
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcsText(`DonorMatch.ng: ${HANGOUT_CONFIG.eventTitle}`)}`,
    `DESCRIPTION:${escapeIcsText(descParts.join('\n\n'))}`,
    `LOCATION:${escapeIcsText(locationLine)}`,
    `URL:${HANGOUT_CONFIG.googleMeetUrl || HANGOUT_CONFIG.canonicalPageUrl}`,
    'BEGIN:VALARM',
    'TRIGGER:-PT15M',
    'ACTION:DISPLAY',
    'DESCRIPTION:DonorMatch Virtual Community Hangout & Awards Ceremony starts in 15 minutes!',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ];

  const outPath = path.join(root, 'public', 'hangout.ics');
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, icsLines.join('\r\n'), 'utf8');
  console.log('SYNCED: public/hangout.ics');
}

async function syncIndexHtmlOg(root: string): Promise<void> {
  const baseUrl = HANGOUT_CONFIG.canonicalPageUrl.replace(/\/+$/, '');
  if (!/^https?:\/\//i.test(baseUrl)) {
    throw new Error(`canonicalPageUrl must be an absolute https:// URL for WhatsApp OG unfurling. Got: ${baseUrl}`);
  }
  const ogImage = `${baseUrl}/og-hangout.jpg`;
  const indexPath = path.join(root, 'index.html');
  let html = await fs.readFile(indexPath, 'utf8');

  html = html
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*("\s*\/?>)/i, `$1${baseUrl}$2`)
    .replace(/(<meta\s+property="og:image"\s+content=")[^"]*("\s*\/?>)/i, `$1${ogImage}$2`)
    .replace(/(<meta\s+name="twitter:image"\s+content=")[^"]*("\s*\/?>)/i, `$1${ogImage}$2`);

  await fs.writeFile(indexPath, html, 'utf8');
  console.log(`SYNCED: index.html OG URLs -> ${baseUrl}`);
}

async function main() {
  const root = process.cwd();
  await syncIcsFile(root);
  await syncIndexHtmlOg(root);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
