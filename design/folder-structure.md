# Folder Structure

This document defines the recommended project structure for **app-whac-a-mole**.

## Proposed Structure

```text
src/
├─ app/
│  ├─ AppNavigator.tsx
│  └─ providers/
│     └─ GameProvider.tsx
│
├─ screens/
│  ├─ HomeScreen.tsx
│  ├─ GameScreen.tsx
│  └─ ResultScreen.tsx
│
├─ components/
│  ├─ game/
│  │  ├─ GameBoard.tsx
│  │  ├─ Hole.tsx
│  │  ├─ Mole.tsx
│  │  ├─ ScoreBoard.tsx
│  │  └─ Timer.tsx
│  │
│  └─ common/
│     ├─ Button.tsx
│     └─ Modal.tsx
│
├─ game/
│  ├─ reducer/
│  │  ├─ gameReducer.ts
│  │  └─ gameActions.ts
│  │
│  ├─ engine/
│  │  ├─ useGameEngine.ts
│  │  ├─ gameLoop.ts
│  │  └─ timer.ts
│  │
│  ├─ factory/
│  │  └─ moleFactory.ts
│  │
│  ├─ strategy/
│  │  ├─ spawnStrategy.ts
│  │  └─ difficultyStrategy.ts
│  │
│  ├─ rules/
│  │  ├─ scoreRules.ts
│  │  └─ comboRules.ts
│  │
│  └─ types/
│     └─ gameTypes.ts
│
├─ hooks/
│  ├─ useAudio.ts
│  ├─ useHaptics.ts
│  └─ useCountdown.ts
│
├─ services/
│  ├─ storageService.ts
│  └─ soundService.ts
│
└─ utils/
   ├─ random.ts
   └─ time.ts
```

---

## Directory Responsibilities

### `app/`
Application-level configuration and composition.

Typical responsibilities:
- navigation setup
- top-level providers
- app bootstrap wiring

---

### `screens/`
Route-level screens.

Typical screens:
- start screen
- gameplay screen
- result screen

These files should focus on composition rather than deep gameplay logic.

---

### `components/`
Reusable UI components.

#### `components/game/`
Game-specific presentation components, such as:
- board
- holes
- moles
- score display
- timer display

#### `components/common/`
Shared UI primitives, such as:
- buttons
- modals
- layout wrappers

---

### `game/`
Core game domain logic.

#### `game/reducer/`
Reducer and actions for state transitions.

#### `game/engine/`
Game orchestration logic, including timers and loop coordination.

#### `game/factory/`
Factories used to create mole and entity objects.

#### `game/strategy/`
Difficulty, spawning, and behavior strategies.

#### `game/rules/`
Scoring, combo, and penalty rules.

#### `game/types/`
Shared type definitions for game state and entities.

---

### `hooks/`
Reusable hooks for behavior that integrates with React.

Examples:
- audio control
- countdown handling
- haptic feedback helpers

---

### `services/`
External or side-effect-oriented utilities.

Examples:
- persistent storage access
- sound management
- future analytics integration

---

### `utils/`
General helper functions.

Examples:
- random number generation
- time formatting
- array helpers

---

## Rationale

This structure is intended to:

- keep presentation and domain logic clearly separated
- support gradual growth from prototype to production
- align with React Native and Expo development conventions
- keep responsibilities easy to understand for future contributors