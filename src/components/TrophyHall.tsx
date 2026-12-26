import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Award, Building2, Download, Heart, Lock, Shield, Sparkles, Star, Trophy, Users } from 'lucide-react';
import type { AwardCategory, EventStage, HangoutConfig } from '../data/hangout.config';
import {
  exportCanvasJpegBlob,
  exportCanvasJpegDataUrl,
  renderHangoutBadgeToCanvas,
} from '../utils/badgeRenderer';
import { buildGoogleCalendarUrl } from '../utils/calendar';
import { getStateDisplayName } from '../utils/nigeriaMap';
import { BadgePreviewModal } from './BadgePreviewModal';

interface TrophyHallProps {
  config: HangoutConfig;
  stage: EventStage;
  onOpenStageModal: () => void;
}

function renderAwardIcon(iconName: AwardCategory['iconName']) {
  const cls = 'w-6 h-6 text-gold-300';
  switch (iconName) {
    case 'heart':
      return <Heart className={cls} />;
    case 'building':
      return <Building2 className={cls} />;
    case 'users':
      return <Users className={cls} />;
    case 'shield':
      return <Shield className={cls} />;
    case 'award':
      return <Award className={cls} />;
    case 'star':
    default:
      return <Star className={cls} />;
  }
}

export const TrophyHall: React.FC<TrophyHallProps> = ({ config, stage, onOpenStageModal }) => {
  const [tappedSealedId, setTappedSealedId] = useState<string | null>(null);
  const [winnerModalOpen, setWinnerModalOpen] = useState<boolean>(false);
  const [winnerJpegUrl, setWinnerJpegUrl] = useState<string>('');
  const [winnerBlob, setWinnerBlob] = useState<Blob | null>(null);
  const [selectedHonoreeName, setSelectedHonoreeName] = useState<string>('');
  const [selectedAwardTitle, setSelectedAwardTitle] = useState<string>('');

  const pageUrlDisplay = config.canonicalPageUrl.replace(/^https?:\/\//i, '').replace(/\/+$/, '');

  const handleMintWinnerCard = async (award: AwardCategory) => {
    if (!award.winner) return;
    const offscreen = document.createElement('canvas');
    await renderHangoutBadgeToCanvas(offscreen, {
      variant: 'winner',
      fullName: award.winner.name,
      roleOrAwardTitle: award.title,
      subtitleOrCategory: award.winner.roleOrOrg,
      stateId: award.winner.state || 'fct',
      pageUrlDisplay,
    });

    const dataUrl = exportCanvasJpegDataUrl(offscreen);
    const blob = await exportCanvasJpegBlob(offscreen);

    setSelectedHonoreeName(award.winner.name);
    setSelectedAwardTitle(award.title);
    setWinnerJpegUrl(dataUrl);
    setWinnerBlob(blob);
    setWinnerModalOpen(true);

    if (typeof window !== 'undefined' && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      try {
        confetti({
          particleCount: 60,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FDE68A', '#F6D365', '#C59B27', '#FFFDF9'],
        });
      } catch {
        // Non-blocking
      }
    }
  };

  return (
    <section id="trophy-hall" className="py-16 sm:py-24 relative border-t border-gold-300/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ruby-900/90 border border-gold-300/40 text-gold-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Trophy className="w-3.5 h-3.5" />
            <span>
              {stage === 'archive' ? '2026 DonorMatch Hall of Honor' : '2026 Community Awards • Sealed Envelopes'}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-ivory tracking-tight">
            Celebrating the Heroes Behind <span className="text-gold-300">Every Match</span>
          </h2>
          <p className="text-sm sm:text-base text-ivory/80 mt-3 leading-relaxed">
            {stage === 'archive'
              ? 'Honoring the donors, campus ambassadors, healthcare facilities, and partners who defined 2026.'
              : 'Six gold-star honors remain under crimson wax seal until our live Google Meet ceremony on Monday, December 28 at 5:00 PM WAT. Tap any envelope to preview what it honors.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {config.awards.map((award) => {
            const isRevealed = stage === 'archive' && Boolean(award.winner);
            const isArchivePending = stage === 'archive' && !award.winner;
            const isTapped = tappedSealedId === award.id;

            return (
              <div
                key={award.id}
                onClick={() => {
                  if (!isRevealed) {
                    setTappedSealedId(isTapped ? null : award.id);
                  }
                }}
                className={`gala-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition relative overflow-hidden ${
                  isRevealed
                    ? 'border-gold-300/80'
                    : 'cursor-pointer hover:border-gold-300/65'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-ruby-950/90 border border-gold-300/40 flex items-center justify-center">
                      {renderAwardIcon(award.iconName)}
                    </div>

                    {isRevealed ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-300 text-ruby-900 text-[11px] font-extrabold uppercase tracking-wider">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>2026 Honoree</span>
                      </span>
                    ) : isArchivePending ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ruby-950/90 border border-gold-300/40 text-gold-200 text-[11px] font-bold">
                        <span>Ceremony Concluded</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ruby-950/90 border border-gold-300/45 text-gold-300 text-[11px] font-bold">
                        <Lock className="w-3 h-3" />
                        <span>Sealed • Dec 28, 5 PM</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-extrabold text-ivory leading-snug">{award.title}</h3>
                  <p className="text-xs sm:text-sm text-ivory/80 mt-2 leading-relaxed">{award.subtitle}</p>
                </div>

                {/* Card Bottom State: Winner Spotlight vs Archive Notice vs Sealed Envelope */}
                <div className="mt-6 pt-4 border-t border-gold-300/20">
                  {isRevealed && award.winner ? (
                    <div className="space-y-3">
                      <div className="rounded-2xl bg-ruby-950/85 border border-gold-300/40 p-3.5">
                        <div className="text-xs font-bold uppercase tracking-wider text-gold-300">Winner</div>
                        <div className="text-lg font-extrabold text-ivory mt-0.5">{award.winner.name}</div>
                        <div className="text-xs text-gold-200 font-medium">
                          {award.winner.roleOrOrg}
                          {award.winner.state ? ` • ${getStateDisplayName(award.winner.state)}` : ''}
                        </div>
                        {award.winner.quote && (
                          <p className="text-xs text-ivory/80 italic mt-2">&ldquo;{award.winner.quote}&rdquo;</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleMintWinnerCard(award)}
                        className="btn-gold w-full py-2.5 px-4 rounded-xl font-extrabold text-xs flex items-center justify-center gap-1.5 transition"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Save 2026 Winner Trophy Card</span>
                      </button>
                    </div>
                  ) : isArchivePending ? (
                    <div className="rounded-2xl bg-ruby-950/75 border border-gold-300/25 p-3 text-xs text-gold-200 text-center font-medium">
                      Official 2026 Honoree Roster Publishing Shortly
                    </div>
                  ) : (
                    <div>
                      <div className="rounded-2xl bg-ruby-950/80 border border-dashed border-gold-300/40 px-3.5 py-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="w-7 h-7 rounded-full btn-gold flex items-center justify-center font-extrabold text-xs">
                            ★
                          </span>
                          <span className="text-xs font-bold text-gold-200">
                            {isTapped ? 'Unseals Live on Google Meet!' : 'Crimson Wax Seal Intact'}
                          </span>
                        </div>
                        <span className="text-[11px] font-semibold text-ivory/65">
                          {isTapped ? 'Set Reminder →' : 'Tap seal'}
                        </span>
                      </div>

                      {isTapped && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenStageModal();
                          }}
                          className="mt-2.5 w-full py-2 px-3 rounded-xl bg-ruby-800/90 border border-gold-300/45 text-gold-200 text-xs font-bold hover:border-gold-300 transition"
                        >
                          Reserve Calendar Pass for Live Reveal →
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <BadgePreviewModal
        isOpen={winnerModalOpen}
        onClose={() => setWinnerModalOpen(false)}
        jpegDataUrl={winnerJpegUrl}
        jpegBlob={winnerBlob}
        attendeeName={selectedHonoreeName}
        roleLabel={selectedAwardTitle}
        variant="winner"
        canonicalPageUrl={config.canonicalPageUrl}
        onOpenCalendarUrl={buildGoogleCalendarUrl(config)}
      />
    </section>
  );
};
