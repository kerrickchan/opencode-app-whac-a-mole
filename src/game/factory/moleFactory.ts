import { GAME_CONFIG } from '@/game/config/gameConfig';
import type { Mole } from '@/game/types/gameTypes';

type CreateMoleParams = {
  now: number;
  goldMoleChance: number;
  visibleMs: number;
};

export function createMole({ now, goldMoleChance, visibleMs }: CreateMoleParams): Mole {
  const isGold = Math.random() < goldMoleChance;
  const type = isGold ? 'gold' : 'normal';

  return {
    id: `${type}-${now}-${Math.random().toString(36).slice(2, 8)}`,
    type,
    points: GAME_CONFIG.molePoints[type],
    visibleUntil: now + visibleMs,
  };
}
