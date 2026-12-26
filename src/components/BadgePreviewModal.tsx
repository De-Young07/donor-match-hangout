import React, { useEffect, useState } from 'react';
import { Check, Download, ExternalLink, Share2, Sparkles, X } from 'lucide-react';
import { buildWhatsAppInviteUrl, canNativeShareFile, isInAppWebView } from '../utils/webview';

interface BadgePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  jpegDataUrl: string;
  jpegBlob: Blob | null;
  attendeeName: string;
  roleLabel: string;
  variant: 'vip' | 'winner';
  canonicalPageUrl: string;
  onOpenCalendarUrl: string;
}

export const BadgePreviewModal: React.FC<BadgePreviewModalProps> = ({
  isOpen,
  onClose,
  jpegDataUrl,
  jpegBlob,
  attendeeName,
  roleLabel,
  variant,
  canonicalPageUrl,
  onOpenCalendarUrl,
}) => {
  const [shareFeedback, setShareFeedback] = useState<string>('');
  const inWebView = isInAppWebView();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen || !jpegDataUrl) return null;

  const fileName =
    variant === 'winner'
      ? `donormatch-2026-award-${(attendeeName || 'honoree').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.jpg`
      : `donormatch-2026-vip-${(attendeeName || 'lifesaver').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.jpg`;

  const fileObj = jpegBlob ? new File([jpegBlob], fileName, { type: 'image/jpeg' }) : null;
  const supportsFileShare = fileObj ? canNativeShareFile(fileObj) : false;

  const handleNativeShare = async () => {
    if (!fileObj) return;
    try {
      await navigator.share({
        title: 'My DonorMatch.ng 2026 Hangout Pass',
        text: `I am attending the DonorMatch.ng Virtual Community Hangout & Awards Ceremony (Mon Dec 28, 5:00 PM WAT)! Mint your VIP Pass: ${canonicalPageUrl}`,
        files: [fileObj],
      });
      setShareFeedback('Shared! See you Monday at 5:00 PM WAT.');
    } catch {
      // User dismissed share sheet; no error toast needed
    }
  };

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = jpegDataUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setShareFeedback('Saved! Post it to your WhatsApp Status, X, or LinkedIn.');
  };

  const waUrl = buildWhatsAppInviteUrl(canonicalPageUrl, attendeeName, roleLabel);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="badge-modal-title"
      onClick={onClose}
    >
      <div
        className="gala-card relative w-full max-w-md rounded-3xl p-5 sm:p-6 text-ivory my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-ruby-900/90 border border-gold-300/30 flex items-center justify-center text-ivory hover:text-gold-300 transition"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-gold-300 text-xs font-bold uppercase tracking-wider mb-1">
          <Sparkles className="w-4 h-4" />
          <span>{variant === 'winner' ? '2026 Official Honoree Card Ready' : '9:16 Status & Story Pass Ready'}</span>
        </div>
        <h3 id="badge-modal-title" className="text-xl font-bold text-ivory mb-3">
          {variant === 'winner' ? 'Save & Share Your Trophy Card' : 'Your Hangout VIP Pass Is Minted!'}
        </h3>

        {/* Real <img> element so mobile WhatsApp/Instagram WebView users can ALWAYS long-press to Save/Share */}
        <div className="relative mx-auto w-56 sm:w-64 rounded-2xl overflow-hidden border-2 border-gold-300/60 shadow-2xl bg-ruby-950">
          <img
            src={jpegDataUrl}
            alt={`DonorMatch 2026 Pass for ${attendeeName || 'Lifesaver'}`}
            className="w-full h-auto block select-auto"
          />
        </div>

        <p className="text-xs text-center text-gold-200/90 mt-2.5">
          {inWebView
            ? 'Tip: Inside WhatsApp/Instagram browser? Long-press the pass image above to Save or Share directly.'
            : 'Sized 9:16 for WhatsApp Status & Stories (also looks sharp on X & LinkedIn).'}
        </p>

        {shareFeedback && (
          <div className="mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-gold-200 bg-ruby-950/80 border border-gold-300/30 rounded-xl py-2 px-3">
            <Check className="w-4 h-4 text-gold-300 shrink-0" />
            <span>{shareFeedback}</span>
          </div>
        )}

        <div className="mt-4 grid grid-cols-1 gap-2.5">
          {supportsFileShare && (
            <button
              type="button"
              onClick={handleNativeShare}
              className="btn-gold w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition"
            >
              <Share2 className="w-4 h-4" />
              <span>Share Image Direct to WhatsApp Status / Apps</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleDownload}
            className={`${
              supportsFileShare
                ? 'bg-ruby-900/90 border border-gold-300/45 text-ivory hover:border-gold-300'
                : 'btn-gold'
            } w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition`}
          >
            <Download className="w-4 h-4" />
            <span>Download Crisp Pass (.JPG)</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-ruby-900/80 border border-gold-300/30 hover:border-gold-300/70 text-ivory py-2.5 px-3 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition text-center"
            >
              <ExternalLink className="w-3.5 h-3.5 text-gold-300 shrink-0" />
              <span>Invite on WhatsApp</span>
            </a>
            <a
              href={onOpenCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-ruby-900/80 border border-gold-300/30 hover:border-gold-300/70 text-ivory py-2.5 px-3 rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 transition text-center"
            >
              <span>+ Lock 5 PM Reminder</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
