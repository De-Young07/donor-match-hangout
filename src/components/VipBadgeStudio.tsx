import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Camera, MapPin, Sparkles, Trash2, User } from 'lucide-react';
import type { HangoutConfig, NigeriaStateId } from '../data/hangout.config';
import { loadAndDownscaleAvatar } from '../utils/avatarUpload';
import {
  exportCanvasJpegBlob,
  exportCanvasJpegDataUrl,
  renderHangoutBadgeToCanvas,
} from '../utils/badgeRenderer';
import { buildGoogleCalendarUrl } from '../utils/calendar';
import { getStateDisplayName, NIGERIA_ZONE_MAP, SORTED_STATE_OPTIONS } from '../utils/nigeriaMap';
import { BadgePreviewModal } from './BadgePreviewModal';

interface VipBadgeStudioProps {
  config: HangoutConfig;
  selectedState: NigeriaStateId;
  onSelectState: (state: NigeriaStateId) => void;
}

export const VipBadgeStudio: React.FC<VipBadgeStudioProps> = ({
  config,
  selectedState,
  onSelectState,
}) => {
  const [fullName, setFullName] = useState<string>('');
  const [role, setRole] = useState<string>(config.badgeRoles[0] || 'Voluntary Lifesaver');
  const [avatarCanvas, setAvatarCanvas] = useState<HTMLCanvasElement | null>(null);
  const [avatarError, setAvatarError] = useState<string>('');
  const [optionalContact, setOptionalContact] = useState<string>('');
  const [isMinting, setIsMinting] = useState<boolean>(false);

  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [mintedDataUrl, setMintedDataUrl] = useState<string>('');
  const [mintedBlob, setMintedBlob] = useState<Blob | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const pageUrlDisplay = config.canonicalPageUrl.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
  const stateZone = NIGERIA_ZONE_MAP[selectedState];

  // Debounced 150ms live 2D Canvas preview (never calls heavy toDataURL on keystrokes)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!canvasRef.current) return;
      renderHangoutBadgeToCanvas(canvasRef.current, {
        variant: 'vip',
        fullName: fullName.trim() || 'Your Name Here',
        roleOrAwardTitle: role,
        stateId: selectedState,
        avatarCanvas,
        pageUrlDisplay,
      }).catch(() => {});
    }, 140);

    return () => window.clearTimeout(timer);
  }, [fullName, role, selectedState, avatarCanvas, pageUrlDisplay]);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setAvatarError('');
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const scaled = await loadAndDownscaleAvatar(file);
      setAvatarCanvas(scaled);
    } catch (err) {
      setAvatarCanvas(null);
      setAvatarError(err instanceof Error ? err.message : 'Unable to load image.');
    }
  };

  const handleRemovePhoto = () => {
    setAvatarCanvas(null);
    setAvatarError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const fireGoldConfetti = () => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    try {
      confetti({
        particleCount: 55,
        spread: 68,
        origin: { y: 0.65 },
        colors: ['#FDE68A', '#F6D365', '#C59B27', '#EF233C', '#FFFDF9'],
      });
    } catch {
      // Non-blocking
    }
  };

  const submitOptionalReminderNonBlocking = () => {
    const webhook = config.rsvpWebhookUrl.trim();
    const contact = optionalContact.trim();
    if (!webhook || !contact) return;

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 4000);

    const payload = new URLSearchParams({
      name: fullName.trim() || 'Attendee',
      role,
      state: getStateDisplayName(selectedState),
      contact,
      submittedAt: new Date().toISOString(),
    });

    fetch(webhook, {
      method: 'POST',
      mode: 'no-cors',
      signal: controller.signal,
      body: payload,
    })
      .catch(() => {})
      .finally(() => window.clearTimeout(timeoutId));
  };

  const handleMintPass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canvasRef.current) return;
    setIsMinting(true);

    try {
      await renderHangoutBadgeToCanvas(canvasRef.current, {
        variant: 'vip',
        fullName: fullName.trim() || 'DonorMatch Lifesaver',
        roleOrAwardTitle: role,
        stateId: selectedState,
        avatarCanvas,
        pageUrlDisplay,
      });

      const jpegUrl = exportCanvasJpegDataUrl(canvasRef.current);
      const blob = await exportCanvasJpegBlob(canvasRef.current);

      setMintedDataUrl(jpegUrl);
      setMintedBlob(blob);
      setModalOpen(true);
      fireGoldConfetti();
      submitOptionalReminderNonBlocking();
    } finally {
      setIsMinting(false);
    }
  };

  return (
    <section id="vip-studio" className="py-14 sm:py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="gala-card rounded-3xl p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Form Studio */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ruby-950/90 border border-gold-300/35 text-gold-300 text-xs font-bold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Interactive 9:16 Pass Studio • Light Up Your State</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-ivory tracking-tight">
                Mint Your Official <span className="text-gold-300">Hangout VIP Pass</span>
              </h2>
              <p className="text-sm sm:text-base text-ivory/80 mt-2 leading-relaxed">
                Customize your crimson-and-gold ceremony pass in seconds, put your state on the DonorMatch Nigeria map,
                and post it to your WhatsApp Status, Instagram Story, X, or LinkedIn.
              </p>

              <form onSubmit={handleMintPass} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="vip-fullname" className="block text-xs font-bold uppercase tracking-wider text-gold-200 mb-1.5">
                    Your Name or Display Handle
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gold-300/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="vip-fullname"
                      type="text"
                      maxLength={46}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Halimah Shuaib or Dr. Adebayo"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-ruby-950/90 border border-gold-300/35 focus:border-gold-300 focus:outline-none text-ivory placeholder:text-ivory/40 text-sm font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="vip-role" className="block text-xs font-bold uppercase tracking-wider text-gold-200 mb-1.5">
                      Community Role / Blood Flair
                    </label>
                    <select
                      id="vip-role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-ruby-950/90 border border-gold-300/35 focus:border-gold-300 focus:outline-none text-ivory text-sm font-medium"
                    >
                      {config.badgeRoles.map((r) => (
                        <option key={r} value={r} className="bg-ruby-950 text-ivory">
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="vip-state" className="block text-xs font-bold uppercase tracking-wider text-gold-200 mb-1.5">
                      Representing State (36 + FCT)
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-gold-300/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        id="vip-state"
                        value={selectedState}
                        onChange={(e) => onSelectState(e.target.value as NigeriaStateId)}
                        className="w-full pl-10 pr-3.5 py-3 rounded-xl bg-ruby-950/90 border border-gold-300/35 focus:border-gold-300 focus:outline-none text-ivory text-sm font-medium"
                      >
                        {SORTED_STATE_OPTIONS.map((st) => (
                          <option key={st.id} value={st.id} className="bg-ruby-950 text-ivory">
                            {st.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* In-Viewport Glowing State Feedback Card + Optional Photo Upload */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="flex items-center gap-3 rounded-2xl bg-ruby-950/75 border border-gold-300/25 px-3.5 py-2.5">
                    {stateZone && (
                      <svg
                        viewBox={`${stateZone.bbox.x - 6} ${stateZone.bbox.y - 6} ${stateZone.bbox.width + 12} ${stateZone.bbox.height + 12}`}
                        className="w-11 h-11 shrink-0"
                        aria-hidden="true"
                      >
                        <path
                          d={stateZone.path}
                          fill="rgba(246, 211, 101, 0.32)"
                          stroke="#F6D365"
                          strokeWidth={Math.max(1.2, Math.max(stateZone.bbox.width, stateZone.bbox.height) * 0.03)}
                        />
                      </svg>
                    )}
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-gold-300">
                        State Beacon Active
                      </div>
                      <div className="text-xs text-ivory/85 truncate">
                        Lighting up <strong>{getStateDisplayName(selectedState)}</strong> on map
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-2xl bg-ruby-950/75 border border-gold-300/25 px-3.5 py-2.5">
                    <input
                      ref={fileInputRef}
                      id="vip-avatar"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handlePhotoChange}
                      className="hidden"
                    />
                    <label
                      htmlFor="vip-avatar"
                      className="cursor-pointer inline-flex items-center gap-2 text-xs font-bold text-gold-200 hover:text-gold-300 transition"
                    >
                      <Camera className="w-4 h-4 text-gold-300 shrink-0" />
                      <span>{avatarCanvas ? 'Change Photo' : 'Add Photo (Optional)'}</span>
                    </label>
                    {avatarCanvas && (
                      <button
                        type="button"
                        onClick={handleRemovePhoto}
                        className="p-1.5 rounded-lg bg-ruby-900/80 text-ivory/75 hover:text-gold-300 transition"
                        aria-label="Remove uploaded photo"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {avatarError && (
                  <p className="text-xs text-gold-200 bg-ruby-950/90 border border-gold-300/35 rounded-xl px-3 py-2">
                    {avatarError}
                  </p>
                )}

                {/* Optional Contact Capture rendered ONLY if rsvpWebhookUrl is configured */}
                {Boolean(config.rsvpWebhookUrl.trim()) && (
                  <div>
                    <label htmlFor="vip-contact" className="block text-xs font-bold uppercase tracking-wider text-gold-200 mb-1.5">
                      Optional: Receive a 4:45 PM Reminder Link (Email or WhatsApp)
                    </label>
                    <input
                      id="vip-contact"
                      type="text"
                      value={optionalContact}
                      onChange={(e) => setOptionalContact(e.target.value)}
                      placeholder="Optional email or +234 WhatsApp number"
                      className="w-full px-4 py-2.5 rounded-xl bg-ruby-950/90 border border-gold-300/30 focus:border-gold-300 focus:outline-none text-ivory placeholder:text-ivory/40 text-sm"
                    />
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isMinting}
                    className="btn-gold w-full py-4 px-6 rounded-2xl font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition disabled:opacity-60"
                  >
                    <Sparkles className="w-5 h-5" />
                    <span>{isMinting ? 'Minting Your Gala Pass...' : 'Mint & Share My 9:16 VIP Pass'}</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Right Live 9:16 Canvas Preview */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-64 sm:w-72 rounded-[26px] p-2 gold-shimmer-border animate-shimmer shadow-2xl">
                <div className="rounded-[20px] overflow-hidden bg-ruby-950">
                  <canvas
                    ref={canvasRef}
                    width={1080}
                    height={1920}
                    className="w-full h-auto block"
                    aria-label="Live preview of your personalized DonorMatch 2026 Hangout VIP Pass"
                  />
                </div>
              </div>
              <p className="text-xs text-ivory/65 mt-3 text-center">
                Live 1080×1920 HD preview • Zero sign-up required
              </p>
            </div>
          </div>
        </div>
      </div>

      <BadgePreviewModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        jpegDataUrl={mintedDataUrl}
        jpegBlob={mintedBlob}
        attendeeName={fullName.trim() || 'DonorMatch Lifesaver'}
        roleLabel={`${role} • ${getStateDisplayName(selectedState)}`}
        variant="vip"
        canonicalPageUrl={config.canonicalPageUrl}
        onOpenCalendarUrl={buildGoogleCalendarUrl(config)}
      />
    </section>
  );
};
