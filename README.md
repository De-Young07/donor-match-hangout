# DonorMatch.ng — 2026 Virtual Community Hangout & Awards Microsite

Interactive Year-in-Impact, 9:16 VIP Pass Studio, Milestone Cinema Filmstrip, and Sealed Awards Hall for the **DonorMatch.ng Virtual Community Hangout & Awards Ceremony** (**Monday, December 28, 2026 • 5:00 PM WAT • Google Meet**).

## Quick Start

```bash
npm install
npm run dev
```

Production build (automatically regenerates `public/hangout.ics` and syncs OpenGraph URLs in `index.html` from `src/data/hangout.config.ts`):

```bash
npm run build
```

## 60-Second Content Updates (`src/data/hangout.config.ts`)

All editable event details live in **`src/data/hangout.config.ts`**:

1. **Add the Live Google Meet Link:**
   Set `googleMeetUrl: 'https://meet.google.com/xxx-xxxx-xxx'` and push to `main`. Every CTA, the scannable desktop QR code, and `public/hangout.ics` update automatically on build.
2. **Update Domain for WhatsApp Link Previews:**
   Set `canonicalPageUrl` to your live HTTPS URL (e.g., `https://hangout.donormatch.ng` or your `https://*.vercel.app` domain) so WhatsApp unfurls `/og-hangout.jpg` cleanly.
3. **Publish 2026 Award Winners After Monday's Ceremony:**
   Populate the `winner` object on each item in `awards[]` inside `src/data/hangout.config.ts` and push to `main` to unlock the permanent **2026 Hall of Honor** and downloadable **Winner Trophy Cards**.
4. **Preview All 3 Lifecycle Stages Anytime:**
   Append `?stage=pre`, `?stage=live`, or `?stage=archive` to the URL.
