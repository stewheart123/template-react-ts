# Architecture

React handles UI and input. `ReactorModel` holds the game rules. Phaser renders the background colour panel. The two sides stay in sync through a shared `EventBus`.

## Layers

```mermaid
flowchart TB
    subgraph react [React]
        App["App.tsx"]
        UI["ReactorCore / game-status / Worker"]
        PhaserGame["PhaserGame.tsx"]
    end
    subgraph model [Model]
        ReactorModel["ReactorModel.ts"]
    end
    subgraph phaser [Phaser]
        ReactorBg["ReactorBg scene"]
    end
    EventBus["EventBus.ts"]
    App --> ReactorModel
    App --> UI
    App --> PhaserGame
    App -->|"emit reactor-phase"| EventBus
    EventBus -->|"on reactor-phase"| ReactorBg
    ReactorBg -->|"emit current-scene-ready"| EventBus
    EventBus --> PhaserGame
    PhaserGame -->|"creates"| ReactorBg
```

| Layer | Owns |
|-------|------|
| **Model** (`ReactorModel.ts`) | Grid state, mine placement, click logic, win/lose rules. No React, no Phaser. |
| **React** (`App.tsx` + components) | Displaying state, buttons, core grid, user input. Mirrors the model into React state. |
| **Phaser** (`ReactorBg.ts`) | Background colour that changes with game phase. |

React UI is overlaid on top of the Phaser canvas inside `.game-column`. The worker character (`Worker.tsx`) is a plain React image — not part of Phaser.

## Game phases

```
ready  ──Start──►  select  ──hit trap──►  gameover
                      │
                      └──fix all cores──►  roundComplete
                                              │
                                         Play again
                                              │
                                              ▼
                                           ready
```

| Phase | Trigger | Background |
|-------|---------|------------|
| `ready` | App mount, Play again | Dark blue |
| `select` | Start button → `reactorModel.startRound()` | Blue |
| `gameover` | Click a broken core → `clickCore()` returns `'lose'` | Red |
| `roundComplete` | Fix enough safe cores → `clickCore()` returns `'win'` | Green |

Phase transitions happen in `App.tsx`: the model is updated first, then `EventBus.emit('reactor-phase', …)` notifies Phaser.

## Core click flow

1. Player clicks a `ReactorCore` tile → `App.handleCoreClick(index)`
2. `reactorModel.clickCore(index)` runs the rules, updates internal state, returns `'ok'`, `'win'`, or `'lose'`
3. `syncFromModel()` copies model state into React (`phase`, `cores`, `fixedCount`, etc.)
4. On `'lose'` or `'win'`, App emits the matching phase:

```ts
const result = reactorModel.clickCore(index);
syncFromModel();

if (result === 'lose') {
    emitPhase('gameover');
} else if (result === 'win') {
    emitPhase('roundComplete');
}
```

5. `ReactorBg` receives `'reactor-phase'` and sets the camera background via `PHASE_COLORS`

Game rules never touch React or Phaser directly — they live entirely in the model.

## EventBus

`EventBus.ts` is a shared pub/sub object imported by both React and Phaser.

| Event | Direction | Purpose |
|-------|-----------|---------|
| `reactor-phase` | React → Phaser | Tells `ReactorBg` which background colour to show |
| `current-scene-ready` | Phaser → React | Lets `PhaserGame` expose the active scene via ref |

**React emits phase changes:**

```ts
EventBus.emit('reactor-phase', nextPhase);
```

**Phaser listens and updates colour:**

```ts
EventBus.on('reactor-phase', (phase) => {
    this.cameras.main.setBackgroundColor(PHASE_COLORS[phase]);
});
```

**Phaser signals it is ready:**

```ts
EventBus.emit('current-scene-ready', this);
```

## Key files

| File | Role |
|------|------|
| `src/game/models/ReactorModel.ts` | Game rules — mine placement, clicks, phases |
| `src/App.tsx` | Orchestrator — calls model, syncs React state, emits phase events |
| `src/game/EventBus.ts` | Bridge between React and Phaser |
| `src/PhaserGame.tsx` | Creates/destroys the Phaser game instance |
| `src/game/scenes/ReactorBg.ts` | Phaser scene — listens for phase, sets background |
| `src/game/phaseColors.ts` | Maps each phase to a background colour |
| `src/reactorCore.tsx` | Single grid tile — presentational, receives state via props |

Boot and Preloader scenes handle asset loading only and sit outside this core link. CSS and static assets are layout/presentation and do not participate in game logic.
