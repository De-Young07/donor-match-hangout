import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Calendar, CheckCircle2, Clock, ExternalLink, RefreshCw, ShieldCheck, Sparkles, Video, X } from 'lucide-react';
import type { EventStage, HangoutConfig } from '../data/hangout.config';
import { buildGoogleCalendarUrl } from '../utils/calendar';

interface StageAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: HangoutConfig;
  stage: EventStage;
  onJumpToVipStudio: () => void;
}

/**
 * Credible Official Google Meet Broadcast Stage Modal:
 * - When `config.googleMeetUrl` is populated: renders Direct 1-Tap Launch + Dynamic Scannable QR Code.
 * - When `config.googleMeetUrl` is empty (pre-broadcast schedule): presents a polished Official
 *   Google Meet Broadcast Lobby Pass with Doors-Open schedule, 1-tap Google Calendar & Apple/Outlook .ics
 *   Calendar Pass, and VIP Badge jump—zero awkward "missing link" placeholders.
 */
export const StageAccessModal: React.FC<StageAccessModalProps> = ({
  isOpen,
  onClose,
  config,
  stage,
  onJumpToVipStudio,
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const hasDirectMeetLink = Boolean(config.googleMeetUrl.trim());
  const googleCalUrl = buildGoogleCalendarUrl(config);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !hasDirectMeetLink) {
      setQrDataUrl('');
      return;
    }
    QRCode.toDataURL(config.googleMeetUrl, {
      width: 240,
      margin: 1,
      color: {
        dark: '#2B0307',
        light: '#FFFDF9',
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch(() => setQrDataUrl(''));
  }, [isOpen, hasDirectMeetLink, config.googleMeetUrl]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="stage-modal-title"
      onClick={onClose}
    >
      <div
        className="gala-card relative w-full max-w-lg rounded-3xl p-6 sm:p-7 text-ivory my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-ruby-900/90 border border-gold-300/30 flex items-center justify-center text-ivory hover:text-gold-300 transition"
          aria-label="Close stage modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ruby-950/90 border border-gold-300/35 text-gold-300 text-xs font-bold uppercase tracking-wider mb-3">
          <Video className="w-3.5 h-3.5" />
          <span>Google Meet • Official Ceremony Stage</span>
        </div>

        <h3 id="stage-modal-title" className="text-2xl font-extrabold text-ivory leading-tight">
          {hasDirectMeetLink
            ? 'Enter the DonorMatch Google Meet Room'
            : 'Official Google Meet Stage & Calendar Pass'}
        </h3>

        <p className="text-sm text-ivory/85 mt-2 leading-relaxed">
          {hasDirectMeetLink
            ? 'Tap below to join directly on your device, or scan the official stage QR code from a second phone.'
            : 'The Google Meet broadcast room opens for community check-in on Monday, December 28 at 4:45 PM WAT ahead of the 5:00 PM Ceremony.'}
        </p>

        {hasDirectMeetLink ? (
          <div className="mt-5 flex flex-col items-center gap-4">
            {qrDataUrl && (
              <div className="p-3 rounded-2xl bg-ivory border-2 border-gold-300 shadow-xl">
                <img src={qrDataUrl} alt="Scan to join DonorMatch Google Meet" className="w-44 h-44 block" />
              </div>
            )}
            <a
              href={config.googleMeetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full py-3.5 px-5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 transition"
            >
              <Video className="w-4 h-4" />
              <span>Join Google Meet Now</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        ) : (
          <div className="mt-5 space-y-3.5">
            <div className="rounded-2xl bg-ruby-950/80 border border-gold-300/25 p-4 space-y-2.5">
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-gold-300 mt-0.5 shrink-0" />
                <div className="text-xs sm:text-sm">
                  <p className="font-bold text-ivory">Monday, December 28, 2026 • 5:00 PM WAT</p>
                  <p className="text-ivory/75 mt-0.5">
                    Red-Carpet Check-In opens at <strong className="text-gold-200">4:45 PM WAT</strong> right here on
                    this portal.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-gold-300 mt-0.5 shrink-0" />
                <p className="text-xs text-ivory/80 leading-relaxed">
                  Lock the event onto your phone calendar below so an automatic 15-minute reminder brings you straight
                  to the live stage door.
                </p>
              </div>
            </div>

            {stage === 'live' ? (
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="btn-gold w-full py-3.5 px-5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 transition"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Refresh Stage Portal for Live Room Entry</span>
              </button>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={googleCalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition text-center"
                >
                  <Calendar className="w-4 h-4 shrink-0" />
                  <span>Add to Google Calendar</span>
                </a>
                <a
                  href="/hangout.ics"
                  download="donormatch-hangout-2026.ics"
                  className="bg-ruby-900/90 border border-gold-300/45 hover:border-gold-300 text-ivory py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition text-center"
                >
                  <CheckCircle2 className="w-4 h-4 text-gold-300 shrink-0" />
                  <span>Apple / Outlook (.ics)</span>
                </a>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                onClose();
                onJumpToVipStudio();
              }}
              className="w-full py-3 px-4 rounded-xl bg-ruby-900/60 border border-gold-300/30 hover:border-gold-300/70 text-gold-200 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition"
            >
              <Sparkles className="w-4 h-4 text-gold-300" />
              <span>Mint Your Personalized Hangout VIP Pass</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
