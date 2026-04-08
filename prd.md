---

# Product Requirements Document (PRD)

## Project Title

**Blasbrix**

---

# 1. Product Overview

Blasbrix is a **high-intensity, physics-based hyper-casual mobile game** where the player launches a large stream of balls to destroy durable blocks before they reach the bottom of the screen.

Unlike traditional brick-breakers, Blasbrix emphasizes:

* **High ball volume (≈60 balls per turn)**
* **Fast-paced gameplay**
* **High durability blocks**
* **Satisfying chain reactions**

The core experience is designed to feel **powerful, chaotic, and visually rewarding**, rather than slow and strategic.

---

# 2. Product Goals

### Primary Goals

* Deliver a **visually satisfying, high-energy gameplay loop**
* Ensure **smooth physics with no lag despite high object count**
* Create **addictive replayability through progression and scaling difficulty**

### Secondary Goals

* Lightweight Android app (< 60 MB)
* Smooth performance on mid-range devices
* Quick session gameplay (1–3 minutes)

---

# 3. Core Gameplay Concept

The player controls a launcher at the bottom of the screen.

Each turn:

* The player aims using drag input
* A stream of ~60 balls is released sequentially
* Balls bounce continuously using **anti-gravity physics (no gravity)**
* Blocks lose durability on each hit
* After all balls return, blocks descend

Game ends when blocks reach the bottom boundary.

---

# 4. Key Gameplay Changes (Improved Version)

| Feature          | Old      | New (Blasbrix)       |
| ---------------- | -------- | -------------------- |
| Ball count       | Low      | ~60 balls            |
| Ball speed       | Moderate | High                 |
| Block durability | Low      | 40+ base HP          |
| Game feel        | Casual   | Intense / satisfying |
| Physics          | Standard | Anti-gravity bounce  |

---

# 5. Core Mechanics

---

## 5.1 Ball System

* Total balls per turn: **~60**
* Balls are released **sequentially with short delay**
* Balls follow **pure physics bounce**
* No gravity applied

### Behavior

* Bounce off walls and blocks
* Return to bottom after movement ends

---

## 5.2 Block System

Each block contains:

| Property | Description                    |
| -------- | ------------------------------ |
| Health   | Minimum 40 (scales with level) |
| Position | Grid-based                     |
| State    | Active / Destroyed             |

### Rules

* Each hit reduces health by 1
* Destroyed at 0

---

## 5.3 Turn System

Turn sequence:

1. Player aims
2. Balls fire sequentially
3. Balls bounce and hit blocks
4. Balls return to bottom
5. Turn ends
6. Blocks shift downward
7. New row spawns

---

## 5.4 Level Progression

Difficulty increases over time.

### Scaling Parameters

| Parameter        | Behavior            |
| ---------------- | ------------------- |
| Block HP         | increases per level |
| Block density    | increases           |
| Spawn complexity | increases           |

Example:

| Level | HP Range |
| ----- | -------- |
| 1–10  | 40–60    |
| 10–30 | 60–120   |
| 30+   | 120–300  |

---

## 5.5 Extra Ball Mechanic

* Special pickups increase total ball count
* Adds exponential gameplay growth
* Encourages long survival

---

# 6. Game Rules

| Rule      | Description                |
| --------- | -------------------------- |
| Damage    | Each hit = -1 HP           |
| Movement  | Blocks move down each turn |
| Game Over | Block reaches bottom       |
| Turn End  | All balls returned         |

---

# 7. User Interface

---

## Main Game Screen

Sections:

### Top

* Score
* Level

### Center

* Game grid (blocks + balls)

### Bottom

* Launcher position
* Aim direction

---

## Game Over Screen

* Final score
* Best score
* Restart button
* Optional continue

---

# 8. Visual Design

### Style

* Minimalist hyper-casual
* Dark background
* Bright blocks
* Glowing balls

### Effects

* Impact flashes
* Smooth bouncing
* Destruction animation

---

# 9. Audio Design

| Event         | Sound       |
| ------------- | ----------- |
| Ball launch   | light click |
| Collision     | bounce tick |
| Block destroy | pop         |
| Game over     | tone        |

---

# 10. Technical Requirements

---

## Performance

| Metric     | Requirement        |
| ---------- | ------------------ |
| FPS        | 60 FPS             |
| Ball Count | 60+ active objects |
| Lag        | none noticeable    |

---

## Physics Requirements

* Perfect elastic collision
* No gravity
* Stable multi-object simulation

---

## Platform

* Android
* Portrait orientation

---

# 11. System Architecture (High-Level)

Modules:

* Ball System
* Block System
* Turn Manager
* Level Generator
* UI Manager
* Physics Engine

---

# 12. Monetization (Optional for later)

* Interstitial ads
* Rewarded continue

---

# 13. Success Criteria

The product is successful if:

* Gameplay feels fast and satisfying
* No physics glitches
* Stable performance with 60 balls
* High replayability

---

# 14. Key Design Principle (IMPORTANT)

Blastbrix is NOT a slow puzzle game.

It must feel:

* **fast**
* **chaotic but controlled**
* **visually rewarding**

If gameplay feels slow → it is incorrect.

---
