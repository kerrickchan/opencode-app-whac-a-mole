export type GameStatus = 'idle' | 'countdown' | 'playing' | 'gameOver';

export type DifficultyTier = 'low' | 'mid' | 'high';

export type MoleType = 'normal' | 'gold';

export type Mole = {
  id: string;
  type: MoleType;
  points: number;
  visibleUntil: number;
};

export type HoleState = {
  holeId: number;
  mole: Mole | null;
};

export type GameState = {
  status: GameStatus;
  score: number;
  countdownRemainingMs: number;
  countdownEndsAt: number | null;
  timeLeftMs: number;
  gameEndsAt: number | null;
  holes: HoleState[];
};

export type GameAction =
  | { type: 'START_COUNTDOWN'; now: number }
  | { type: 'COUNTDOWN_TICK'; now: number }
  | { type: 'TICK'; now: number }
  | { type: 'SPAWN_MOLE'; holeId: number; mole: Mole }
  | { type: 'EXPIRE_MOLES'; now: number }
  | { type: 'HIT_MOLE'; holeId: number; now: number }
  | { type: 'END_GAME' }
  | { type: 'RESET_GAME' };
