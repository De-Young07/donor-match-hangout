import React, { useMemo, useState } from 'react';
import { HANGOUT_CONFIG, type EventStage, type NigeriaStateId } from './data/hangout.config';
import { useEventStage } from './hooks/useEventStage';
import { EcosystemFooter } from './components/EcosystemFooter';
import { HeroLaunchpad } from './components/HeroLaunchpad';
import { NigeriaPulseStory } from './components/NigeriaPulseStory';
import { PhotoFilmstrip } from './components/PhotoFilmstrip';
import { StageAccessModal } from './components/StageAccessModal';
import { StickyNavBar } from './components/StickyNavBar';
import { TrophyHall } from './components/TrophyHall';
import { VipBadgeStudio } from './components/VipBadgeStudio';

export const App: React.FC = () => {
  const [selectedState, setSelectedState] = useState<NigeriaStateId>('kwara');
  const [stageModalOpen, setStageModalOpen] = useState<boolean>(false);

  const { stage, isLobbyPreStart, countdown, setPreviewStage } = useEventStage(HANGOUT_CONFIG);

  // Only show the stage-rehearsal switcher when explicitly requested via ?preview=1 or ?stage=...
  const showRehearsalBar = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const sp = new URLSearchParams(window.location.search);
    return sp.has('preview') || sp.has('stage');
  }, []);

  const jumpToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-ivory">
      {showRehearsalBar && (
        <div className="bg-ruby-900 border-b border-gold-300/35 px-4 py-1.5 text-xs flex flex-wrap items-center justify-center gap-2">
          <span className="font-bold text-gold-300 uppercase tracking-wider">Stage Preview Mode:</span>
          {(['pre', 'live', 'archive'] as EventStage[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setPreviewStage(s)}
              className={`px-2.5 py-0.5 rounded-full font-bold uppercase ${
                stage === s ? 'btn-gold' : 'bg-ruby-950 text-ivory/80 border border-gold-300/30'
              }`}
            >
              {s}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPreviewStage(null)}
            className="underline text-ivory/75 ml-2"
          >
            Auto UTC
          </button>
        </div>
      )}

      <StickyNavBar
        config={HANGOUT_CONFIG}
        stage={stage}
        onOpenStageModal={() => setStageModalOpen(true)}
        onJumpToSection={jumpToSection}
      />

      <main className="flex-1">
        <HeroLaunchpad
          config={HANGOUT_CONFIG}
          stage={stage}
          isLobbyPreStart={isLobbyPreStart}
          countdown={countdown}
          onJumpToVipStudio={() => jumpToSection('vip-studio')}
          onJumpToAwards={() => jumpToSection('trophy-hall')}
          onOpenStageModal={() => setStageModalOpen(true)}
        />

        <VipBadgeStudio
          config={HANGOUT_CONFIG}
          selectedState={selectedState}
          onSelectState={setSelectedState}
        />

        <NigeriaPulseStory
          config={HANGOUT_CONFIG}
          selectedState={selectedState}
          onSelectState={setSelectedState}
        />

        <PhotoFilmstrip photos={HANGOUT_CONFIG.photos} />

        <TrophyHall
          config={HANGOUT_CONFIG}
          stage={stage}
          onOpenStageModal={() => setStageModalOpen(true)}
        />
      </main>

      <EcosystemFooter config={HANGOUT_CONFIG} />

      <StageAccessModal
        isOpen={stageModalOpen}
        onClose={() => setStageModalOpen(false)}
        config={HANGOUT_CONFIG}
        stage={stage}
        onJumpToVipStudio={() => jumpToSection('vip-studio')}
      />
    </div>
  );
};

export default App;
