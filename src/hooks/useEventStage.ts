import { useEffect, useMemo, useState } from 'react';
import type { EventStage, HangoutConfig } from '../data/hangout.config';

export interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  totalMsRemaining: number;
}

export interface EventStageState {
  stage: EventStage;
  isLobbyPreStart: boolean; // True between 4:45 PM WAT (15:45Z) and 5:00 PM WAT (16:00Z)
  isOverridden: boolean;
  countdown: CountdownParts;
  setPreviewStage: (next: EventStage | null) => void;
}

function pad2(n: number): string {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0');
}

function computeCountdown(targetMs: number, nowMs: number): CountdownParts {
  const diff = Math.max(0, targetMs - nowMs);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days: pad2(days),
    hours: pad2(hours),
    minutes: pad2(minutes),
    seconds: pad2(seconds),
    totalMsRemaining: diff,
  };
}

function readQueryStage(): EventStage | null {
  if (typeof window === 'undefined') return null;
  const raw = new URLSearchParams(window.location.search).get('stage');
  if (raw === 'pre' || raw === 'live' || raw === 'archive') {
    return raw;
  }
  return null;
}

export function useEventStage(config: HangoutConfig): EventStageState {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [manualOverride, setManualOverride] = useState<EventStage | null>(() => readQueryStage());

  useEffect(() => {
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const lobbyStartMs = useMemo(() => new Date(config.liveWindowStartUtc).getTime(), [config.liveWindowStartUtc]);
  const eventStartMs = useMemo(() => new Date(config.eventStartUtc).getTime(), [config.eventStartUtc]);
  const liveEndMs = useMemo(() => new Date(config.liveWindowEndUtc).getTime(), [config.liveWindowEndUtc]);

  const resolvedStage: EventStage = useMemo(() => {
    if (manualOverride) return manualOverride;
    if (config.forceStage) return config.forceStage;
    if (nowMs < lobbyStartMs) return 'pre';
    if (nowMs < liveEndMs) return 'live';
    return 'archive';
  }, [manualOverride, config.forceStage, nowMs, lobbyStartMs, liveEndMs]);

  const isLobbyPreStart = useMemo(() => {
    if (manualOverride || config.forceStage) return false;
    return resolvedStage === 'live' && nowMs < eventStartMs;
  }, [manualOverride, config.forceStage, resolvedStage, nowMs, eventStartMs]);

  const countdown = useMemo(() => computeCountdown(eventStartMs, nowMs), [eventStartMs, nowMs]);

  const setPreviewStage = (next: EventStage | null) => {
    setManualOverride(next);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (next) {
        url.searchParams.set('stage', next);
      } else {
        url.searchParams.delete('stage');
      }
      window.history.replaceState({}, '', url.toString());
    }
  };

  return {
    stage: resolvedStage,
    isLobbyPreStart,
    isOverridden: Boolean(manualOverride || config.forceStage),
    countdown,
    setPreviewStage,
  };
}
