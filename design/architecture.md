# Architecture

The architecture of the application is designed to be modular and scalable. The main components include the game engine, user interface, and backend services. Each component can be developed and tested independently, ensuring a clear separation of concerns.

## Components
- **Game Engine**: Responsible for the game logic and state management.
- **User Interface**: Handles user interactions and displays game state.
- **Backend Services**: Manages data persistence and multiplayer functionalities.

# State Machine

The state machine defines the different states of the game and the transitions between them. The main states include:

- **Idle**: The game is waiting for user input.
- **Playing**: The game is in progress, and the user can interact with the game elements.
- **GameOver**: The game has ended, and the final score is displayed.

Transitions:
- Idle to Playing: When the user starts the game.
- Playing to GameOver: When the time runs out.
- GameOver to Idle: When the user restarts the game.

# Data Flow

Data flows through various components as follows:

1. User inputs interact with the user interface.
2. The user interface updates the game engine with the current state.
3. The game engine processes the game logic and updates the interface accordingly.
4. Any necessary data is sent to backend services for storage or retrieval.

# Folder Structure

The folder structure of the project is as follows:

```
app-whac-a-mole/
├── src/
│   ├── components/
│   ├── styles/
│   └── utils/
├── public/
└── design/
    ├── architecture.md
    ├── state-machine.md
    ├── data-flow.md
    ├── folder-structure.md
    └── design-patterns.md
```

# Design Patterns

The following design patterns are implemented in the application:
- **Singleton**: Used for managing game state.
- **Observer**: Used to update the UI based on state changes.
- **Factory**: Used to create game objects dynamically.