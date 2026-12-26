import React, { useEffect, useRef, useState } from 'react';
import { Activity, CheckCircle2, HeartHandshake, MapPin, MessageSquareHeart } from 'lucide-react';
import type { HangoutConfig, NigeriaStateId } from '../data/hangout.config';
import { getStateDisplayName, NIGERIA_VIEWBOX, NIGERIA_ZONES } from '../utils/nigeriaMap';

interface NigeriaPulseStoryProps {
  config: HangoutConfig;
  selectedState: NigeriaStateId;
  onSelectState: (state: NigeriaStateId) => void;
}

export const NigeriaPulseStory: React.FC<NigeriaPulseStoryProps> = ({
  config,
  selectedState,
  onSelectState,
}) => {
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);
  const chapterRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-chapter-idx'));
            if (!Number.isNaN(idx)) {
              setActiveChapterIdx(idx);
            }
          }
        });
      },
      {
        rootMargin: '-28% 0px -42% 0px',
        threshold: 0.15,
      }
    );

    chapterRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [config.chapters.length]);

  const activeChapter = config.chapters[activeChapterIdx] || config.chapters[0];
  const highlightedSet = new Set<NigeriaStateId>(activeChapter?.highlightStates || []);

  return (
    <section id="pulse-story" className="py-16 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ruby-900/90 border border-gold-300/35 text-gold-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Activity className="w-3.5 h-3.5" />
            <span>The Pulse of Life • 72-BPM Impact Journey</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-ivory tracking-tight leading-tight">
            How a Simple Idea Became a <span className="text-gold-300">Life-Saving Network</span>
          </h2>
          <p className="text-sm sm:text-base text-ivory/80 mt-3 leading-relaxed">
            Every 0.83 seconds, a human heart beats. Scroll through our 2025-2026 chapters or tap any Nigerian state on
            the live map to see how DonorMatch connects voluntary donors, hospitals, and communities when every minute
            counts.
          </p>
        </div>

        {/* Scrollytelling Sticky Map + Chapter Stream */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Sticky Interactive 37-Zone Nigeria Map */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="gala-card rounded-3xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-gold-300 animate-ping" />
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-200">
                    {activeChapter?.badge}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ivory/85 bg-ruby-950/90 border border-gold-300/30 px-3 py-1 rounded-full">
                  <MapPin className="w-3.5 h-3.5 text-gold-300" />
                  <span>Your Pin: {getStateDisplayName(selectedState)}</span>
                </span>
              </div>

              <div className="relative w-full aspect-[744/600]">
                <svg
                  viewBox={NIGERIA_VIEWBOX}
                  className="w-full h-full drop-shadow-[0_12px_25px_rgba(0,0,0,0.55)]"
                  role="img"
                  aria-label="Interactive map of Nigeria highlighting DonorMatch impact across 36 states and FCT Abuja"
                >
                  {NIGERIA_ZONES.map((zone) => {
                    const isUserState = zone.id === selectedState;
                    const isChapterActive = highlightedSet.has(zone.id);

                    const fill = isUserState
                      ? '#F6D365'
                      : isChapterActive
                      ? 'rgba(229, 35, 60, 0.72)'
                      : 'rgba(92, 6, 16, 0.55)';

                    const stroke = isUserState
                      ? '#FFFDF9'
                      : isChapterActive
                      ? '#F6D365'
                      : 'rgba(246, 211, 101, 0.24)';

                    return (
                      <path
                        key={zone.id}
                        d={zone.path}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isUserState ? 2.4 : isChapterActive ? 1.6 : 0.9}
                        onClick={() => onSelectState(zone.id)}
                        className="cursor-pointer transition-colors duration-300 hover:opacity-90"
                      >
                        <title>{zone.name}</title>
                      </path>
                    );
                  })}

                  {/* Centroid Pulse Beacons so compact states (FCT Abuja, Lagos) pop unmistakably on mobile */}
                  {NIGERIA_ZONES.filter((z) => highlightedSet.has(z.id) || z.id === selectedState).map((zone) => {
                    const isUser = zone.id === selectedState;
                    return (
                      <g key={`beacon-${zone.id}`} className="pointer-events-none">
                        <circle
                          cx={zone.bbox.cx}
                          cy={zone.bbox.cy}
                          r={isUser ? 16 : 11}
                          fill="none"
                          stroke={isUser ? '#FFFDF9' : '#F6D365'}
                          strokeWidth={isUser ? 2.2 : 1.6}
                          opacity="0.65"
                        />
                        <circle
                          cx={zone.bbox.cx}
                          cy={zone.bbox.cy}
                          r={isUser ? 6.5 : 4.5}
                          fill={isUser ? '#FFFDF9' : '#FDE68A'}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Active Chapter Live Callout Footer inside Map Card */}
              <div className="mt-3 pt-3 border-t border-gold-300/20 flex items-center justify-between gap-4">
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-gold-300">{activeChapter?.statValue}</div>
                  <div className="text-xs text-ivory/80">{activeChapter?.statLabel}</div>
                </div>
                <div className="text-[11px] text-ivory/60 text-right">
                  Tap any state on map
                  <br />
                  to move your VIP beacon
                </div>
              </div>
            </div>
          </div>

          {/* Scrollable 4-Chapter Narrative Stream */}
          <div className="lg:col-span-6 space-y-5">
            {config.chapters.map((chapter, idx) => {
              const isCurrent = idx === activeChapterIdx;
              return (
                <div
                  key={chapter.id}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  data-chapter-idx={idx}
                  onClick={() => setActiveChapterIdx(idx)}
                  className={`rounded-3xl p-6 sm:p-7 transition-all cursor-pointer border ${
                    isCurrent
                      ? 'gala-card border-gold-300/70 shadow-2xl'
                      : 'bg-ruby-900/35 border-gold-300/15 hover:border-gold-300/35'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-gold-300">
                      {chapter.badge}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-ruby-950/90 border border-gold-300/30 text-gold-200 text-xs font-bold">
                      {chapter.statValue}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-ivory leading-snug">{chapter.title}</h3>
                  <p className="text-sm text-ivory/85 mt-2.5 leading-relaxed">{chapter.body}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Verified Traction Ledger (6 Cards from Official DonorMatch Guide) */}
        <div className="mt-14">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-gold-300 mb-4">
            Verified 2025-2026 Impact Ledger
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {config.verifiedMetrics.map((m) => (
              <div key={m.label} className="gala-card rounded-2xl p-4 flex flex-col justify-between">
                <div className="text-2xl sm:text-3xl font-extrabold text-gold-300">{m.value}</div>
                <div className="mt-2">
                  <div className="text-xs sm:text-sm font-bold text-ivory leading-tight">{m.label}</div>
                  <div className="text-[11px] text-ivory/70 mt-1 leading-snug">{m.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real Voices & Rescues (ABUTH Zaria O-Negative & UITH Ilorin SMS Gratitude Loop) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {config.realStories.map((story) => (
            <div
              key={story.id}
              className="gala-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between border-gold-300/35"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-300">
                    <MessageSquareHeart className="w-4 h-4" />
                    <span>{story.tag}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-ruby-950/90 border border-gold-300/35 text-[11px] font-bold text-gold-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold-300" />
                    <span>{story.turnaroundBadge}</span>
                  </span>
                </div>

                <h4 className="text-lg sm:text-xl font-extrabold text-ivory">{story.headline}</h4>

                <blockquote className="mt-3 rounded-2xl bg-ruby-950/80 border-l-4 border-gold-300 p-4 text-sm text-ivory/90 italic leading-relaxed">
                  &ldquo;{story.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-4 pt-3 border-t border-gold-300/15 flex items-center justify-between gap-2 text-xs text-ivory/75">
                <span className="font-medium">{story.attribution}</span>
                <button
                  type="button"
                  onClick={() => onSelectState(story.stateId)}
                  className="shrink-0 inline-flex items-center gap-1 text-gold-300 hover:underline font-bold"
                >
                  <HeartHandshake className="w-3.5 h-3.5" />
                  <span>Pin {story.location.split(',')[0]}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
