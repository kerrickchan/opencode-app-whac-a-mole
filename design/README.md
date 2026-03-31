# Design Documents

This directory contains the design documentation for **app-whac-a-mole**.

## Documents

- [architecture.md](./architecture.md)  
  High-level architecture overview, including major modules and responsibilities.

- [state-machine.md](./state-machine.md)  
  Defines the game lifecycle states, transitions, and reducer-oriented control flow.

- [data-flow.md](./data-flow.md)  
  Explains how user input, actions, reducer updates, and UI rendering move through the app.

- [folder-structure.md](./folder-structure.md)  
  Proposes the recommended project layout for source files, gameplay logic, hooks, and services.

- [design-patterns.md](./design-patterns.md)  
  Describes the architectural and coding patterns recommended for this project.

## Purpose

These documents are intended to:

- align implementation decisions before coding
- keep gameplay logic maintainable
- separate UI concerns from game-domain logic
- make future development easier for contributors

## Recommended Reading Order

1. `architecture.md`
2. `state-machine.md`
3. `data-flow.md`
4. `folder-structure.md`
5. `design-patterns.md`