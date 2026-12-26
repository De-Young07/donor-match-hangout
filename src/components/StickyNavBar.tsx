import React from 'react';
import { Calendar, Radio, Sparkles, Trophy, Video } from 'lucide-react';
import type { EventStage, HangoutConfig } from '../data/hangout.config';
import { DonorMatchWordmark } from './DonorMatchEmblem';

interface StickyNavBarProps {
  config: HangoutConfig;
  stage: EventStage;
  onOpenStageModal: () => void;
  onJumpToSection: (id: string) => void;
}

export const StickyNavBar: React.FC<StickyNavBarProps> = ({
  config,
  stage,
  onOpenStageModal,
  onJumpToSection,
}) => {
  const hasMeet = Boolean(config.googleMeetUrl.trim());

  return (
    <header className="sticky top-0 z-40 w-full bg-ruby-950/85 backdrop-blur-md border-b border-gold-300/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <a
          href="#top"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 rounded-lg"
          aria-label="DonorMatch.ng Hangout Home"
        >
          <DonorMatchWordmark compact />
        </a>

        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold tracking-wide uppercase text-ivory/80">
          <button
            type="button"
            onClick={() => onJumpToSection('vip-studio')}
            className="hover:text-gold-300 transition"
          >
            VIP Pass
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection('pulse-story')}
            className="hover:text-gold-300 transition"
          >
            2026 Impact
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection('photo-gallery')}
            className="hover:text-gold-300 transition"
          >
            Moments
          </button>
          <button
            type="button"
            onClick={() => onJumpToSection('trophy-hall')}
            className="hover:text-gold-300 transition"
          >
            Awards
          </button>
        </nav>

        <div className="flex items-center gap-2">
          {stage === 'live' ? (
            hasMeet ? (
              <a
                href={config.googleMeetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold px-3.5 py-2 rounded-full font-extrabold text-xs flex items-center gap-1.5 transition"
              >
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>Join Live Now</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenStageModal}
                className="btn-gold px-3.5 py-2 rounded-full font-extrabold text-xs flex items-center gap-1.5 transition"
              >
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>Live Stage</span>
              </button>
            )
          ) : stage === 'archive' ? (
            <button
              type="button"
              onClick={() => onJumpToSection('trophy-hall')}
              className="btn-gold px-3.5 py-2 rounded-full font-extrabold text-xs flex items-center gap-1.5 transition"
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>2026 Hall of Honor</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={onOpenStageModal}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-ruby-900/80 border border-gold-300/35 hover:border-gold-300 text-ivory text-xs font-semibold transition"
              >
                {hasMeet ? <Video className="w-3.5 h-3.5 text-gold-300" /> : <Calendar className="w-3.5 h-3.5 text-gold-300" />}
                <span>{hasMeet ? 'Google Meet Room' : 'Dec 28 • 5 PM WAT'}</span>
              </button>
              <button
                type="button"
                onClick={() => onJumpToSection('vip-studio')}
                className="btn-gold px-3.5 py-2 rounded-full font-extrabold text-xs flex items-center gap-1.5 transition"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Mint VIP Pass</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
