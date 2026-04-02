import type { DifficultyTier } from '../types/gameTypes';

export const GAME_CONFIG = {
  boardSize: 9,
  countdownMs: 3000,
  gameDurationMs: 30000,
  timerTickMs: 100,
  scoreTiers: {
    low: {
      spawnIntervalMs: 900,
      moleVisibleMs: 1000,
      goldMoleChance: 0.08,
      maxActiveMoles: 1,
    },
    mid: {
      spawnIntervalMs: 700,
      moleVisibleMs: 850,
      goldMoleChance: 0.12,
      maxActiveMoles: 2,
    },
    high: {
      spawnIntervalMs: 550,
      moleVisibleMs: 700,
      goldMoleChance: 0.16,
      maxActiveMoles: 3,
    },
  },
  molePoints: {
    normal: 1,
    gold: 3,
  },
} as const;

export function getDifficultyTier(score: number): DifficultyTier {
  if (score >= 20) {
    return 'high';
  }

  if (score >= 10) {
    return 'mid';
  }

  return 'low';
}
