# Data Flow

This document describes how data moves through **app-whac-a-mole** during gameplay.

## Guiding Principle

The application should follow a **unidirectional data flow**:

1. user interaction occurs
2. an action is dispatched
3. state is updated through the reducer
4. UI re-renders from state
5. side effects run outside the reducer when necessary

This model keeps behavior predictable and easier to debug.

---

## Interaction Flow

```mermaid
sequenceDiagram
    participant U as User
    participant H as Hole
    participant GE as Game Engine
    participant R as Reducer
    participant S as Store
    participant UI as UI Components

    U->>H: Tap hole
    H->>GE: onPress(holeId)
    GE->>R: dispatch(HIT_MOLE)
    R->>S: update state
    S->>UI: trigger re-render
    UI->>U: score/timer/board updated
```

---

## Example: Hit Action

A typical hit interaction should flow as follows:

```text
User taps a hole
→ Hole component forwards the hole identifier
→ an action is dispatched: HIT_MOLE
→ reducer validates current game state and hole contents
→ reducer updates score and board state
→ UI re-renders with the new score and board
→ sound, vibration, or animation may be triggered separately
```

---

## Spawn Flow

Spawning should be controlled by the game engine or a scheduling hook:

```text
Spawn timer fires
→ dispatch(SPAWN_MOLE)
→ spawn logic selects a target hole
→ moleFactory creates the mole payload
→ state updates
→ GameBoard re-renders
```

---

## Timer Flow

Timer progression should also be action-driven:

```text
Timer interval ticks
→ dispatch(TICK)
→ reducer decrements timeLeft
→ if timeLeft <= 0, transition to gameOver
→ timer UI updates automatically
```

---

## Reducer Responsibilities

The reducer should remain pure.

The reducer **should**:
- update state deterministically
- validate legal transitions
- apply scoring and board updates

The reducer **should not**:
- play sounds
- trigger animations directly
- write to storage
- perform async work

---

## Side Effects

Side effects should be handled by hooks, services, or effect handlers.

Examples:
- sound playback
- haptic feedback
- local persistence
- analytics events
- non-state animation triggers

This keeps business logic isolated from platform concerns.

---

## Why This Matters

A disciplined data flow provides:

- easier debugging
- improved testability
- more predictable rendering behavior
- cleaner separation between state updates and side effects