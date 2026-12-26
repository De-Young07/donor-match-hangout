import React from 'react';
import { Calendar, QrCode, Radio, Sparkles, Trophy, Video } from 'lucide-react';
import type { EventStage, HangoutConfig } from '../data/hangout.config';
import type { CountdownParts } from '../hooks/useEventStage';
import { buildGoogleCalendarUrl } from '../utils/calendar';
import { CeremonyScriptSvg, DonorMatchWordmark, GoldStarTrophySvg } from './DonorMatchEmblem';

interface HeroLaunchpadProps {
  config: HangoutConfig;
  stage: EventStage;
  isLobbyPreStart: boolean;
  countdown: CountdownParts;
  onJumpToVipStudio: () => void;
  onJumpToAwards: () => void;
  onOpenStageModal: () => void;
}

export const HeroLaunchpad: React.FC<HeroLaunchpadProps> = ({
  config,
  stage,
  isLobbyPreStart,
  countdown,
  onJumpToVipStudio,
  onJumpToAwards,
  onOpenStageModal,
}) => {
  const hasMeet = Boolean(config.googleMeetUrl.trim());
  const googleCalUrl = buildGoogleCalendarUrl(config);

  return (
    <section id="top" className="relative overflow-hidden pt-8 pb-14 sm:pt-12 sm:pb-20">
      {/* Ambient crimson & gold gala spotlights */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[680px] rounded-full opacity-35 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(246, 211, 101, 0.28) 0%, rgba(165, 14, 32, 0.22) 45%, rgba(29, 2, 5, 0) 72%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Narrative & Stage Controls */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="mb-4 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ruby-800/90 border border-gold-300/40 text-gold-200 text-xs font-bold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-gold-300 animate-ping" />
                {stage === 'live'
                  ? isLobbyPreStart
                    ? 'Doors Open Now • Google Meet'
                    : 'Happening Live Now • Google Meet'
                  : stage === 'archive'
                  ? '2026 Year-in-Impact & Hall of Honor'
                  : 'Mon, Dec 28, 2026 • 5:00 PM WAT • Google Meet'}
              </span>
            </div>

            <div className="hidden sm:block mb-3">
              <DonorMatchWordmark />
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-ivory leading-[1.08]">
              Virtual Community{' '}
              <span className="block text-gold-300 mt-1">Hangout &amp; Awards</span>
            </h1>

            <div className="w-52 sm:w-64 mx-auto lg:mx-0 -mt-1 mb-3">
              <CeremonyScriptSvg className="w-full h-auto" />
            </div>

            <p className="text-sm sm:text-base text-ivory/85 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {config.eventSubtitle}. Step inside our interactive 2025-2026 impact story, explore milestone memories from
              across Nigeria, and claim your personalized Hangout VIP Pass.
            </p>

            {/* Stage-Reactive Countdown / Live Portal / Archive Banner */}
            {stage === 'pre' && (
              <div className="mt-6 inline-grid grid-cols-4 gap-2.5 sm:gap-3.5 max-w-md mx-auto lg:mx-0">
                {[
                  { value: countdown.days, label: 'Days' },
                  { value: countdown.hours, label: 'Hours' },
                  { value: countdown.minutes, label: 'Mins' },
                  { value: countdown.seconds, label: 'Secs' },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="gala-card rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-center min-w-[68px] sm:min-w-[78px]"
                  >
                    <div className="text-2xl sm:text-3xl font-extrabold text-gold-300 tabular-nums leading-none">
                      {unit.value}
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-ivory/70 mt-1">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {stage === 'live' && (
              <div className="mt-6 gala-card rounded-2xl p-4 sm:p-5 border-gold-300/60 max-w-lg mx-auto lg:mx-0">
                <div className="flex items-center justify-center lg:justify-start gap-2 text-gold-300 font-extrabold text-xs uppercase tracking-wider">
                  <Radio className="w-4 h-4 animate-pulse" />
                  <span>
                    {isLobbyPreStart
                      ? `Red-Carpet Lobby Open • Ceremony Starts in ${countdown.minutes}:${countdown.seconds}`
                      : 'Google Meet Broadcast Stage Is Live'}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-ivory/85 mt-1.5">
                  Donors, ambassadors, healthcare heroes, and ecosystem partners are gathering now for the 2026
                  community celebration and live award reveals.
                </p>
              </div>
            )}

            {/* Primary & Secondary Action Row */}
            <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3">
              {stage === 'live' ? (
                hasMeet ? (
                  <a
                    href={config.googleMeetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold w-full sm:w-auto px-6 py-3.5 rounded-2xl font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition"
                  >
                    <Video className="w-5 h-5" />
                    <span>Enter Google Meet Stage Now</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenStageModal}
                    className="btn-gold w-full sm:w-auto px-6 py-3.5 rounded-2xl font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition"
                  >
                    <Video className="w-5 h-5" />
                    <span>Open Live Stage Portal</span>
                  </button>
                )
              ) : stage === 'archive' ? (
                <button
                  type="button"
                  onClick={onJumpToAwards}
                  className="btn-gold w-full sm:w-auto px-6 py-3.5 rounded-2xl font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition"
                >
                  <Trophy className="w-5 h-5" />
                  <span>Explore 2026 Hall of Honor</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onJumpToVipStudio}
                  className="btn-gold w-full sm:w-auto px-6 py-3.5 rounded-2xl font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Mint My Hangout VIP Pass</span>
                </button>
              )}

              {stage !== 'archive' && (
                <a
                  href={googleCalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-ruby-900/85 border border-gold-300/45 hover:border-gold-300 text-ivory font-bold text-sm flex items-center justify-center gap-2 transition"
                >
                  <Calendar className="w-4 h-4 text-gold-300" />
                  <span>Add 5:00 PM Reminder to Calendar</span>
                </a>
              )}

              <button
                type="button"
                onClick={onOpenStageModal}
                className="w-full sm:w-auto px-4 py-3.5 rounded-2xl bg-ruby-950/80 border border-gold-300/30 hover:border-gold-300/70 text-gold-200 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition"
              >
                {hasMeet ? <QrCode className="w-4 h-4 text-gold-300" /> : <Video className="w-4 h-4 text-gold-300" />}
                <span>{hasMeet ? 'Google Meet Link & QR' : 'Google Meet Stage Info'}</span>
              </button>
            </div>
          </div>

          {/* Right 3D-Lit Gold Star Trophy Centerpiece */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-64 sm:w-80 lg:w-[340px] flex items-center justify-center">
              <div
                className="absolute inset-6 rounded-full border border-gold-300/25 animate-pulseRing pointer-events-none"
                aria-hidden="true"
              />
              <div className="animate-heartbeat w-full">
                <GoldStarTrophySvg className="w-full h-auto drop-shadow-[0_22px_38px_rgba(0,0,0,0.65)]" />
              </div>
            </div>

            {/* Event Pill Cards mirroring flier.jpeg */}
            <div className="mt-3 grid grid-cols-3 gap-2 w-full max-w-md">
              <div className="rounded-2xl bg-ivory text-ruby-900 p-3 text-center shadow-lg">
                <div className="text-[10px] font-bold uppercase tracking-wider text-ruby-600">Monday</div>
                <div className="text-xs sm:text-sm font-extrabold leading-tight mt-0.5">Dec 28, 2026</div>
              </div>
              <div className="rounded-2xl bg-ruby-600 border border-gold-300/40 text-ivory p-3 text-center shadow-lg">
                <div className="text-[10px] font-bold uppercase tracking-wider text-gold-200">5:00 PM WAT</div>
                <div className="text-xs sm:text-sm font-extrabold leading-tight mt-0.5">Google Meet</div>
              </div>
              <button
                type="button"
                onClick={onJumpToVipStudio}
                className="rounded-2xl bg-ruby-900 border border-gold-300/50 hover:border-gold-300 text-gold-200 p-3 text-center shadow-lg transition"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-gold-300">Free Entry</div>
                <div className="text-xs sm:text-sm font-extrabold leading-tight mt-0.5 text-ivory">Claim Pass →</div>
              </button>
            </div>
          </div>
        </div>

        {/* Above-the-fold Verified Credibility Strip */}
        <div className="mt-12 pt-8 border-t border-gold-300/15 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {[
            { num: '2,500+', label: 'Registered Voluntary Donors' },
            { num: '50+', label: 'Hospitals & Clinics Reached' },
            { num: '66 Lives', label: 'Emergency Donations Fulfilled' },
            { num: 'S-VCG Cohort 2', label: 'Federal Ministry of Education' },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl bg-ruby-900/55 border border-gold-300/20 px-4 py-3.5 text-center sm:text-left"
            >
              <div className="text-xl sm:text-2xl font-extrabold text-gold-300">{item.num}</div>
              <div className="text-xs text-ivory/80 font-medium mt-0.5">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
