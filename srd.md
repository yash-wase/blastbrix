
---

# Software Requirements Specification (SRS)

## Project Title

**BlastBrix – Android Physics-Based Hyper-Casual Game**

---

# 1. Introduction

## 1.1 Purpose

This document defines the **functional and non-functional requirements** for the BlastBrix mobile game. It serves as a reference for development, testing, and system validation.

---

## 1.2 Scope

BlastBrix is a **single-player, turn-based physics game** where the player launches multiple balls to destroy blocks with numerical durability before they reach the bottom of the screen.

The system will:

* Simulate real-time 2D physics interactions
* Manage high object counts (~60 balls)
* Provide responsive touch-based gameplay
* Support progressive difficulty scaling
* Run on Android devices

---

## 1.3 Definitions

| Term  | Meaning                           |
| ----- | --------------------------------- |
| Ball  | Moving object that damages blocks |
| Block | Static object with health value   |
| Turn  | One complete shooting cycle       |
| HP    | Health points of a block          |
| FPS   | Frames per second                 |

---

# 2. Overall Description

---

## 2.1 Product Perspective

BlastBrix is a **standalone mobile application** built using a 2D game engine (e.g., Phaser).

It includes:

* Game loop system
* Physics engine
* UI rendering
* Input handling
* Android packaging

---

## 2.2 Product Functions

The system shall:

* Capture player input for aiming
* Launch multiple balls sequentially
* Simulate ball physics with bounce behavior
* Detect collisions with blocks and walls
* Update block health
* Manage turn lifecycle
* Generate new levels dynamically
* Detect game over condition
* Display UI feedback

---

## 2.3 User Characteristics

| User Type     | Description            |
| ------------- | ---------------------- |
| Casual Player | Plays short sessions   |
| Repeat Player | Attempts higher scores |

No login or account system required.

---

## 2.4 Operating Environment

| Component   | Specification |
| ----------- | ------------- |
| Platform    | Android       |
| Orientation | Portrait      |
| Framework   | Phaser.js     |
| Language    | JavaScript    |
| Input       | Touch         |

---

## 2.5 Constraints

* Must support **60+ simultaneous moving objects**
* Must maintain smooth performance (≈60 FPS)
* Must work on mid-range Android devices
* No gravity-based physics (anti-gravity only)

---

## 2.6 Assumptions

* Device supports touch input
* Device supports WebGL or Canvas rendering
* User interacts with single-touch gestures

---

# 3. Functional Requirements

---

# 3.1 Game Initialization

* FR-1: The system shall load all assets before gameplay begins
* FR-2: The system shall initialize score, level, and game state

---

# 3.2 Input & Aiming

* FR-3: The system shall detect drag input
* FR-4: The system shall calculate aiming direction vector
* FR-5: The system shall display a trajectory guide
* FR-6: The system shall initiate shooting on release

---

# 3.3 Ball System

* FR-7: The system shall spawn approximately 60 balls per turn
* FR-8: Balls shall be released sequentially with fixed delay
* FR-9: Balls shall move at constant velocity
* FR-10: Balls shall bounce off walls and blocks
* FR-11: Balls shall not be affected by gravity

---

# 3.4 Collision System

* FR-12: The system shall detect ball–block collisions
* FR-13: The system shall detect ball–wall collisions
* FR-14: The system shall reflect ball direction on collision

---

# 3.5 Block System

* FR-15: Each block shall have a numeric health value
* FR-16: Each collision shall reduce block health by 1
* FR-17: Blocks shall be destroyed when health reaches zero

---

# 3.6 Turn Management

* FR-18: The system shall track active balls
* FR-19: The system shall detect when all balls return
* FR-20: The system shall end turn only after all balls are inactive

---

# 3.7 Level Progression

* FR-21: The system shall move blocks downward after each turn
* FR-22: The system shall generate a new row of blocks
* FR-23: Block health shall increase with level

---

# 3.8 Game Over

* FR-24: The system shall detect when any block reaches the bottom
* FR-25: The system shall stop gameplay
* FR-26: The system shall display game over screen

---

# 3.9 UI System

* FR-27: The system shall display score
* FR-28: The system shall display level
* FR-29: The system shall provide restart functionality

---

# 4. External Interface Requirements

---

## 4.1 User Interface

* Touch-based input
* Minimal UI overlay
* Clear visual hierarchy

---

## 4.2 Hardware Interface

* Touchscreen input
* GPU rendering support

---

## 4.3 Software Interface

| Component   | Role              |
| ----------- | ----------------- |
| Phaser.js   | Game engine       |
| Android SDK | Build environment |

---

# 5. Non-Functional Requirements

---

## 5.1 Performance

| Requirement | Value       |
| ----------- | ----------- |
| Frame Rate  | 60 FPS      |
| Ball Count  | ≥ 60        |
| Load Time   | < 3 seconds |

---

## 5.2 Reliability

* No ball should get stuck
* Turn must always complete
* Physics must remain stable

---

## 5.3 Usability

* Simple drag-and-release control
* Immediate feedback

---

## 5.4 Maintainability

* Modular code structure
* Clear separation of systems

---

## 5.5 Portability

* Must run on Android devices with different screen sizes

---

# 6. System Architecture (Summary)

The system consists of:

* GameScene Controller
* Ball System
* Block System
* Turn Manager
* Level Manager
* UI Manager

All modules interact through the central game loop.

---

# 7. Data Requirements

| Data       | Description       |
| ---------- | ----------------- |
| Score      | Player score      |
| Level      | Current level     |
| Ball Count | Active balls      |
| Block HP   | Durability values |

---

# 8. Error Handling

The system shall handle:

* Asset load failure
* Physics inconsistencies
* Rendering issues

Fallback: restart current game state.

---

# 9. Acceptance Criteria

The system is accepted if:

* Gameplay runs without crashes
* Balls behave correctly
* Turn system functions reliably
* Performance remains stable with 60 balls
* Game installs and runs on Android

---

# 10. Future Enhancements

* Power-ups
* Special blocks
* Skins
* Leaderboards

---

# Final Note

This SRS is now **aligned with your upgraded design direction**:

* High-speed gameplay
* High ball count
* Anti-gravity physics
* Strong block durability

---

