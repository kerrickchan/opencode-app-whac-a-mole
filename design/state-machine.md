# Game State Machine

This document defines the state machine used to control gameplay flow in **app-whac-a-mole**.

## Purpose

A Whac-A-Mole game is fundamentally state-driven.
A formal state model prevents invalid behavior such as:

- spawning moles while paused
- accepting taps after the game has ended
- scoring before the game has started

Using a state machine keeps the game lifecycle explicit and predictable.

---

## States

### `idle`

The initial state before a session begins.

Responsibilities:
- render the start screen or idle board
- allow difficulty selection
- wait for the player to begin

### `countdown`

A short pre-game transition state used to prepare the board.

Responsibilities:
- display the countdown overlay
- initialize timers
- reset score and board state

### `playing`

The active gameplay state.

Responsibilities:
- spawn moles
- accept tap input
- update score and timer
- apply combo, penalty, or bonus rules

### `paused`

A temporary suspended state.

Responsibilities:
- freeze gameplay
- show a pause overlay
- allow the player to resume or exit

Disallowed behavior:
- timer progression
- mole spawning
- score changes

### `gameOver`

The terminal state of a game session.

Responsibilities:
- present end-of-game results
- persist score if needed
- allow restart or navigation away

Disallowed behavior:
- spawning new entities
- accepting gameplay input for scoring

---

## State Diagram

```mermaid
stateDiagram-v2
    [*] --> idle
    idle --> countdown: Start
    countdown --> playing: Countdown finished
    playing --> paused: Pause
    paused --> playing: Resume
    playing --> gameOver: Time up / HP = 0
    gameOver --> idle: Restart
```

---

## Recommended State Model

```ts
type GameStatus = 'idle' | 'countdown' | 'playing' | 'paused' | 'gameOver';

type GameState = {
  status: GameStatus;
  score: number;
  timeLeft: number;
  difficulty: 'easy' | 'normal' | 'hard';
  holes: HoleState[];
};
```

---

## Recommended Actions

```ts
type Action =
  | { type: 'START_COUNTDOWN' }
  | { type: 'START_GAME' }
  | { type: 'PAUSE_GAME' }
  | { type: 'RESUME_GAME' }
  | { type: 'END_GAME' }
  | { type: 'TICK' }
  | { type: 'HIT_MOLE'; holeId: number }
  | { type: 'SPAWN_MOLE' }
  | { type: 'RESET_GAME' };
```

---

## Transition Rules

### `idle -> countdown`
Triggered when the player starts a session.

### `countdown -> playing`
Triggered automatically when the countdown completes.

### `playing -> paused`
Triggered when the player pauses the game.

### `paused -> playing`
Triggered when the player resumes the game.

### `playing -> gameOver`
Triggered when:
- the timer reaches zero
- a health-based loss condition is met
- another game-ending condition is satisfied

### `gameOver -> idle`
Triggered when the player restarts or returns to the home screen.

---

## Benefits

A state machine provides the following advantages:

- explicit lifecycle control
- fewer illegal state transitions
- more predictable gameplay behavior
- easier reducer design and automated testing