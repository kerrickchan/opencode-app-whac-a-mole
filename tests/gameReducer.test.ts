import test from 'node:test';
import assert from 'node:assert/strict';

import { GAME_CONFIG } from '../src/game/config/gameConfig';
import { createInitialGameState, gameReducer } from '../src/game/reducer/gameReducer';

test('starts countdown from idle', () => {
  const now = 1_000;
  const state = createInitialGameState();

  const nextState = gameReducer(state, { type: 'START_COUNTDOWN', now });

  assert.equal(nextState.status, 'countdown');
  assert.equal(nextState.countdownEndsAt, now + GAME_CONFIG.countdownMs);
  assert.equal(nextState.countdownRemainingMs, GAME_CONFIG.countdownMs);
  assert.equal(nextState.score, 0);
});

test('transitions from countdown to playing when countdown reaches zero', () => {
  const now = 2_000;
  const countdownState = gameReducer(createInitialGameState(), { type: 'START_COUNTDOWN', now });

  const nextState = gameReducer(countdownState, {
    type: 'COUNTDOWN_TICK',
    now: now + GAME_CONFIG.countdownMs,
  });

  assert.equal(nextState.status, 'playing');
  assert.equal(nextState.countdownRemainingMs, 0);
  assert.equal(nextState.countdownEndsAt, null);
  assert.equal(nextState.timeLeftMs, GAME_CONFIG.gameDurationMs);
  assert.equal(nextState.gameEndsAt, now + GAME_CONFIG.countdownMs + GAME_CONFIG.gameDurationMs);
});

test('scores a valid hit and clears the mole from its hole', () => {
  const startNow = 3_000;
  const countdownState = gameReducer(createInitialGameState(), { type: 'START_COUNTDOWN', now: startNow });
  const playingState = gameReducer(countdownState, {
    type: 'COUNTDOWN_TICK',
    now: startNow + GAME_CONFIG.countdownMs,
  });

  const mole = {
    id: 'normal-1',
    type: 'normal' as const,
    points: GAME_CONFIG.molePoints.normal,
    visibleUntil: startNow + GAME_CONFIG.countdownMs + 1_000,
  };

  const spawnedState = gameReducer(playingState, {
    type: 'SPAWN_MOLE',
    holeId: 2,
    mole,
  });

  const nextState = gameReducer(spawnedState, {
    type: 'HIT_MOLE',
    holeId: 2,
    now: startNow + GAME_CONFIG.countdownMs + 500,
  });

  assert.equal(nextState.score, 1);
  assert.equal(nextState.holes[2]?.mole, null);
});

test('expires moles after their visibility window', () => {
  const startNow = 4_000;
  const countdownState = gameReducer(createInitialGameState(), { type: 'START_COUNTDOWN', now: startNow });
  const playingState = gameReducer(countdownState, {
    type: 'COUNTDOWN_TICK',
    now: startNow + GAME_CONFIG.countdownMs,
  });

  const mole = {
    id: 'gold-1',
    type: 'gold' as const,
    points: GAME_CONFIG.molePoints.gold,
    visibleUntil: startNow + GAME_CONFIG.countdownMs + 200,
  };

  const spawnedState = gameReducer(playingState, {
    type: 'SPAWN_MOLE',
    holeId: 5,
    mole,
  });

  const nextState = gameReducer(spawnedState, {
    type: 'EXPIRE_MOLES',
    now: startNow + GAME_CONFIG.countdownMs + 201,
  });

  assert.equal(nextState.holes[5]?.mole, null);
});

test('ends the game when the timer runs out', () => {
  const startNow = 5_000;
  const countdownState = gameReducer(createInitialGameState(), { type: 'START_COUNTDOWN', now: startNow });
  const playingState = gameReducer(countdownState, {
    type: 'COUNTDOWN_TICK',
    now: startNow + GAME_CONFIG.countdownMs,
  });

  const nextState = gameReducer(playingState, {
    type: 'TICK',
    now: startNow + GAME_CONFIG.countdownMs + GAME_CONFIG.gameDurationMs,
  });

  assert.equal(nextState.status, 'gameOver');
  assert.equal(nextState.timeLeftMs, 0);
  assert.equal(nextState.gameEndsAt, null);
  assert.ok(nextState.holes.every((hole) => hole.mole === null));
});
