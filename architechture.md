---

# BlastBrix — System Architecture & Flow Document

---

# 1. System Overview

BlastBrix follows a **modular, state-driven architecture** where a central game controller coordinates all subsystems.

The system is designed for:

* High object count (≈60 balls)
* Real-time physics interactions
* Deterministic turn-based flow

---

# 2. High-Level Architecture

```plaintext
GameScene (Core Controller)
│
├── InputController
├── AimSystem
├── BallSystem
├── BlockSystem
├── CollisionSystem
├── TurnManager
├── LevelManager
└── UIManager
```

---

# 3. Module Responsibilities

## 3.1 GameScene (Core Controller)

* Initializes all systems
* Maintains global state
* Runs update loop
* Coordinates communication between modules

---

## 3.2 InputController

* Captures touch/mouse input
* Sends drag data to AimSystem

---

## 3.3 AimSystem

* Calculates direction vector
* Renders trajectory line
* Outputs normalized direction

---

## 3.4 BallSystem

* Spawns balls (≈60 per turn)
* Controls velocity and movement
* Tracks active balls
* Detects when balls return

---

## 3.5 BlockSystem

* Maintains grid of blocks
* Stores block HP
* Handles damage and destruction

---

## 3.6 CollisionSystem

* Handles:

  * ball ↔ block collisions
  * ball ↔ wall collisions
* Triggers block damage events

---

## 3.7 TurnManager (CRITICAL MODULE)

Controls full gameplay cycle:

* start turn
* track active balls
* detect turn completion
* trigger next state

---

## 3.8 LevelManager

* Generates new rows
* Scales difficulty
* Controls block HP growth

---

## 3.9 UIManager

* Updates score
* Displays level
* Handles game over screen

---

# 4. Game State Machine

This is the **most important part of your system**.

```plaintext
IDLE
↓
AIMING
↓
SHOOTING
↓
RESOLVING
↓
NEXT_TURN
↓
IDLE
```

---

## State Definitions

### IDLE

* Waiting for player input

---

### AIMING

* Player dragging
* Trajectory visible

---

### SHOOTING

* Balls spawning sequentially
* Input disabled

---

### RESOLVING

* Balls bouncing
* Waiting for all balls to stop

---

### NEXT_TURN

* Blocks move down
* New blocks spawn

---

# 5. Core Game Flow

```plaintext
Player Drag Input
→ AimSystem calculates direction
→ Player releases input
→ TurnManager starts SHOOTING

→ BallSystem spawns balls (delayed sequence)

→ Balls collide with:
   - walls (bounce)
   - blocks (damage)

→ BlockSystem updates HP

→ Balls return to bottom

→ TurnManager detects all balls inactive

→ NEXT_TURN:
   - move blocks down
   - spawn new row

→ Check game over

→ Back to IDLE
```

---

# 6. Ball Lifecycle

```plaintext
Spawn → Move → Collide → Bounce → Return → Deactivate
```

### Important Rules

* Balls must **never get stuck**
* Balls must **always return**
* No gravity applied

---

# 7. Block Lifecycle

```plaintext
Spawn → Take Damage → Update HP → Destroy
```

---

# 8. Data Flow

```plaintext
Input
→ AimSystem
→ BallSystem (spawn direction)
→ CollisionSystem
→ BlockSystem (HP reduction)
→ TurnManager (check completion)
→ LevelManager (spawn next)
→ UIManager (update score)
```

---

# 9. Turn Completion Logic (CRITICAL)

Turn ends ONLY when:

```plaintext
activeBalls == 0
AND all balls returned to bottom
```

---

# 10. Ball Spawning Flow

```plaintext
FOR i = 1 → 60
   delay(i * spawnDelay)
   spawn ball with same direction
```

---

# 11. Performance Architecture

Because of high load (60 balls), implement:

---

## 11.1 Object Pooling (MANDATORY)

```plaintext
Pre-create ball objects
Reuse instead of creating/destroying
```

---

## 11.2 Collision Optimization

* Use simple physics bodies
* Avoid unnecessary checks
* Keep block grid structured

---

## 11.3 Update Optimization

* Only update active objects
* Avoid heavy calculations per frame

---

# 12. Grid System (Blocks)

Use a structured grid:

```plaintext
[ x ][ x ][   ][ x ]
[   ][ x ][ x ][   ]
```

* Each cell = block or empty
* Makes movement predictable

---

# 13. Failure Handling

Game Over when:

```plaintext
ANY block reaches bottom row
```

---

# 14. Critical Constraints

| Constraint          | Reason             |
| ------------------- | ------------------ |
| No gravity          | consistent physics |
| Bounce = 1          | no energy loss     |
| High FPS            | smooth gameplay    |
| Sequential spawning | visual clarity     |

---

# 15. Common Failure Points (Avoid These)

| Problem            | Cause                   |
| ------------------ | ----------------------- |
| Balls stuck        | bad collision handling  |
| Turn never ends    | active ball not tracked |
| Lag                | no pooling              |
| Uncontrolled chaos | too low spawn delay     |

---

# 16. Final Architecture Principle

> **Single source of truth = TurnManager**

Everything must depend on it for:

* start
* progress
* completion

---

# What You Now Have

With this document, you now have:

* Full system structure ✅
* Clear module responsibilities ✅
* Game state machine ✅
* Data flow ✅
* Performance strategy ✅

---
