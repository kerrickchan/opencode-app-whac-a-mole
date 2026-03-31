# Design Patterns

This document outlines the design patterns recommended for **app-whac-a-mole**.

## Overview

The project should avoid unnecessary architectural complexity while still applying patterns that provide clear value.

The most appropriate patterns for this game are:

- **State Machine / Reducer**
- **Strategy**
- **Factory**
- **Observer-style UI updates through React**

These patterns fit React Native development particularly well because the framework is already centered around state, composition, and rendering.

---

## 1. State Machine / Reducer

This is the most important pattern in the project.

### Purpose
Use it to model the game lifecycle:

- `idle`
- `countdown`
- `playing`
- `paused`
- `gameOver`

### Why it is useful
- makes game flow explicit
- prevents illegal transitions
- centralizes gameplay state updates
- improves readability and testability

### Recommended implementation
- `useReducer`
- optionally combined with `Context` or `Zustand`

---

## 2. Strategy Pattern

Use the Strategy pattern for interchangeable gameplay rules.

### Good use cases
- difficulty modes
- mole spawn timing
- score calculation variants
- special event behavior

### Example concept

```ts
type SpawnStrategy = {
  nextDelay: () => number;
  moleDuration: () => number;
};
```

### Why it is useful
- avoids large conditional blocks
- makes balancing easier
- keeps rule variation modular and isolated

---

## 3. Factory Pattern

Use the Factory pattern to create gameplay entities consistently.

### Good use cases
- normal mole
- gold mole
- bomb mole

### Example concept

```ts
type MoleType = 'normal' | 'gold' | 'bomb';

function createMole(type: MoleType) {
  switch (type) {
    case 'normal':
      return { type, points: 1, duration: 800 };
    case 'gold':
      return { type, points: 5, duration: 500 };
    case 'bomb':
      return { type, points: -3, duration: 700 };
  }
}
```

### Why it is useful
- centralizes entity creation
- makes future expansion easier
- keeps construction logic out of UI and orchestration code

---

## 4. Observer Pattern

React already provides an observer-style rendering model.

When shared state changes, dependent UI updates automatically.

### Typical examples
- score display updates
- timer updates
- mole visibility updates
- pause / game-over overlays update

### Why it is useful
- reduces manual synchronization
- keeps components focused on rendering
- aligns naturally with React's model

---

## Optional Patterns

### Command Pattern
May be useful if the project later adds:
- replay support
- input event history
- tap sequence debugging
- advanced analytics tracking

### Singleton-like Services
May be useful for:
- sound management
- storage access
- analytics

In React Native, this is often implemented more simply as:
- shared modules
- service wrappers
- context-backed helpers

---

## Patterns to Avoid Prematurely

Avoid overengineering with:
- deep inheritance trees
- one class per hole
- one class per mole type unless required by real complexity
- tightly coupled UI and gameplay logic

### Why to avoid them
- React Native favors composition over inheritance
- reducer- and hook-based code is easier to maintain
- data-driven logic is easier to test and evolve

---

## Recommended Pattern Combination

For this project, the preferred architecture is:

- **State Machine / Reducer** for game flow
- **Strategy** for difficulty and spawn behavior
- **Factory** for entity creation
- **Observer-style React rendering** for UI updates

This combination provides a strong balance between clarity, extensibility, and implementation simplicity