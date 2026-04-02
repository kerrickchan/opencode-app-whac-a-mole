import { GAME_CONFIG } from '../config/gameConfig';
import type { GameAction, GameState, HoleState } from '../types/gameTypes';

function createInitialHoles(): HoleState[] {
  return Array.from({ length: GAME_CONFIG.boardSize }, (_, holeId) => ({
    holeId,
    mole: null,
  }));
}

export function createInitialGameState(): GameState {
  return {
    status: 'idle',
    score: 0,
    countdownRemainingMs: GAME_CONFIG.countdownMs,
    countdownEndsAt: null,
    timeLeftMs: GAME_CONFIG.gameDurationMs,
    gameEndsAt: null,
    holes: createInitialHoles(),
  };
}

function clearExpiredMoles(holes: HoleState[], now: number): HoleState[] {
  return holes.map((hole) => {
    if (!hole.mole || hole.mole.visibleUntil >= now) {
      return hole;
    }

    return {
      ...hole,
      mole: null,
    };
  });
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_COUNTDOWN': {
      if (state.status !== 'idle') {
        return state;
      }

      return {
        ...createInitialGameState(),
        status: 'countdown',
        countdownEndsAt: action.now + GAME_CONFIG.countdownMs,
      };
    }

    case 'COUNTDOWN_TICK': {
      if (state.status !== 'countdown' || state.countdownEndsAt === null) {
        return state;
      }

      const countdownRemainingMs = Math.max(0, state.countdownEndsAt - action.now);

      if (countdownRemainingMs > 0) {
        return {
          ...state,
          countdownRemainingMs,
        };
      }

      return {
        ...state,
        status: 'playing',
        countdownRemainingMs: 0,
        countdownEndsAt: null,
        timeLeftMs: GAME_CONFIG.gameDurationMs,
        gameEndsAt: action.now + GAME_CONFIG.gameDurationMs,
      };
    }

    case 'TICK': {
      if (state.status !== 'playing' || state.gameEndsAt === null) {
        return state;
      }

      const timeLeftMs = Math.max(0, state.gameEndsAt - action.now);

      if (timeLeftMs > 0) {
        return {
          ...state,
          timeLeftMs,
        };
      }

      return {
        ...state,
        status: 'gameOver',
        timeLeftMs: 0,
        gameEndsAt: null,
        holes: state.holes.map((hole) => ({
          ...hole,
          mole: null,
        })),
      };
    }

    case 'SPAWN_MOLE': {
      if (state.status !== 'playing') {
        return state;
      }

      return {
        ...state,
        holes: state.holes.map((hole) => {
          if (hole.holeId !== action.holeId || hole.mole) {
            return hole;
          }

          return {
            ...hole,
            mole: action.mole,
          };
        }),
      };
    }

    case 'EXPIRE_MOLES': {
      if (state.status !== 'playing') {
        return state;
      }

      return {
        ...state,
        holes: clearExpiredMoles(state.holes, action.now),
      };
    }

    case 'HIT_MOLE': {
      if (state.status !== 'playing') {
        return state;
      }

      const hole = state.holes.find((item) => item.holeId === action.holeId);

      if (!hole?.mole || hole.mole.visibleUntil < action.now) {
        return state;
      }

      return {
        ...state,
        score: state.score + hole.mole.points,
        holes: state.holes.map((item) => {
          if (item.holeId !== action.holeId) {
            return item;
          }

          return {
            ...item,
            mole: null,
          };
        }),
      };
    }

    case 'END_GAME': {
      if (state.status === 'gameOver') {
        return state;
      }

      return {
        ...state,
        status: 'gameOver',
        timeLeftMs: 0,
        countdownEndsAt: null,
        gameEndsAt: null,
        holes: state.holes.map((hole) => ({
          ...hole,
          mole: null,
        })),
      };
    }

    case 'RESET_GAME': {
      return createInitialGameState();
    }

    default: {
      return state;
    }
  }
}
