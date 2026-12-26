export function isInAppWebView(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return /WhatsApp|Instagram|FBAN|FBAV|FB_IAB|Twitter|Line\/|LinkedInApp|wv\)|WebView/i.test(ua);
}

export function canNativeShareFile(file: File): boolean {
  try {
    if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
      return false;
    }
    if (typeof navigator.canShare === 'function') {
      return navigator.canShare({ files: [file] });
    }
    return false;
  } catch {
    return false;
  }
}

export function buildWhatsAppInviteUrl(pageUrl: string, customName?: string, roleLabel?: string): string {
  const intro = customName
    ? `I just minted my *DonorMatch.ng 2026 Hangout VIP Pass* (${roleLabel || 'Lifesaver'})!`
    : `Join us for the *DonorMatch.ng Virtual Community Hangout & Awards Ceremony*!`;

  const message = [
    intro,
    '',
    'Celebrating 2,500+ voluntary donors, 50+ partner hospitals & real lives saved across Nigeria.',
    'Date: Monday, December 28, 2026 • 5:00 PM WAT (Google Meet)',
    '',
    `Claim your VIP Pass & join us here: ${pageUrl}`,
  ].join('\n');

  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
