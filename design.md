
---

# Game Design Document (GDD)

## Project Title

**Blastrix**

---

# 1. Game Vision

Blastrix is a **high-intensity, physics-driven destruction game** where the player unleashes a stream of balls to break through increasingly durable blocks.

The game is designed to deliver:

* **Fast-paced action**
* **High visual satisfaction**
* **Controlled chaos**
* **Short but addictive sessions**

---

# 2. Core Design Philosophy

### 2.1 Feel of the Game

The game must feel:

* Fast (no waiting)
* Powerful (many balls, strong hits)
* Satisfying (visual + audio feedback)
* Smooth (no jitter or lag)

If the game feels slow or empty → design has failed.

---

### 2.2 Player Experience Loop

```
Aim → Release → Chaos → Satisfaction → Progress → Repeat
```

---

# 3. Core Gameplay Loop

1. Player aims using drag input
2. Player releases to fire balls
3. Balls bounce rapidly and hit blocks
4. Blocks lose health and break
5. Balls return to bottom
6. Blocks shift downward
7. New blocks spawn
8. Repeat

---

# 4. Game Mechanics Design

---

## 4.1 Ball System Design

### Key Parameters

| Parameter   | Value            | Purpose             |
| ----------- | ---------------- | ------------------- |
| Ball Count  | ~60              | Creates intensity   |
| Ball Speed  | High (~800–1000) | Keeps gameplay fast |
| Spawn Delay | 30–50 ms         | Smooth stream       |
| Bounce      | Perfect (1.0)    | No energy loss      |
| Gravity     | None             | Pure physics        |

---

### Behavior Design

* Balls should behave like **laser ricochets**
* Movement must be **predictable but chaotic**
* No slowdown over time

---

### Design Insight

Too slow → boring
Too fast → uncontrollable

Optimal zone = **controlled chaos**

---

## 4.2 Block System Design

### Block Types

#### 1. Standard Block

* HP: 40+
* Basic unit of gameplay

#### 2. Heavy Block (future)

* Higher HP
* Larger size or different color

#### 3. Bonus Block

* Grants extra balls

---

### Visual Feedback

* HP number updates instantly
* Color changes with damage
* Small hit flash on impact

---

## 4.3 Difficulty Curve Design

### Core Principle

Difficulty must increase **smoothly but noticeably**

---

### Scaling Model

```
HP = Base + (Level × Multiplier)
```

Example:

| Level | HP Range |
| ----- | -------- |
| 1–10  | 40–60    |
| 10–30 | 60–120   |
| 30–60 | 120–250  |
| 60+   | 250+     |

---

### Density Scaling

* Early: sparse blocks
* Mid: moderate density
* Late: dense + stacked

---

## 4.4 Turn System Design

Turn ends when:

* All balls return to bottom

Then:

* Blocks shift down
* New row spawns

---

### Critical Design Rule

No delay between turns.

Game must feel continuous.

---

# 5. Aiming System Design

### Mechanic

* Drag to aim
* Show trajectory line

---

### Design Requirements

* Highly responsive
* Accurate prediction
* Smooth visual guide

---

### Constraint

Limit angle to avoid vertical abuse:

* Prevent near-horizontal infinite loops
* Clamp angle range

---

# 6. Reward & Satisfaction Design

This is the MOST important section.

---

## 6.1 Hit Feedback

Each hit should include:

* visual flash
* slight scale effect
* sound feedback

---

## 6.2 Destruction Feedback

When block breaks:

* pop animation
* particle burst
* satisfying sound

---

## 6.3 Chain Reaction Feel

When many balls hit:

* rapid number decrease
* visual chaos
* high dopamine effect

---

# 7. Screen Design

---

## 7.1 Gameplay Screen Layout

```
[ SCORE | LEVEL ]

[   GAME GRID   ]
[   BLOCK AREA  ]

[               ]

[   LAUNCHER    ]
```

---

## 7.2 Visual Hierarchy

* Blocks → primary focus
* Balls → dynamic focus
* UI → minimal distraction

---

# 8. Controls Design

| Input   | Action |
| ------- | ------ |
| Drag    | Aim    |
| Release | Shoot  |

Must be:

* instant response
* no input lag

---

# 9. Failure Design (Game Over)

Game ends when:

* block reaches bottom

---

### Game Over Experience

* quick transition
* show score immediately
* allow instant restart

---

# 10. Game Feel Tuning

---

## Key Variables to Tune

| Variable      | Effect     |
| ------------- | ---------- |
| Ball speed    | pacing     |
| Ball count    | intensity  |
| Spawn delay   | smoothness |
| Block HP      | difficulty |
| Block density | challenge  |

---

### Golden Rule

If player feels:

* bored → increase speed/balls
* overwhelmed → reduce density

---

# 11. Performance Design

---

## Requirements

* Handle 60+ balls simultaneously
* Maintain 60 FPS
* No physics glitches

---

## Optimization Strategy

* object pooling for balls
* limit collision checks
* lightweight assets

---

# 12. Retention Design

---

## Hook Factors

* satisfying destruction
* increasing power (more balls)
* visible progression

---

## Replay Motivation

* beat high score
* reach higher level
* unlock better runs

---

# 13. Future Design Extensions

* power-ups (multi-hit balls, explosive balls)
* special blocks
* skins
* daily challenges

---

# 14. Critical Design Risks

| Risk              | Solution         |
| ----------------- | ---------------- |
| Too chaotic       | tune spawn delay |
| Too slow          | increase speed   |
| Performance drop  | optimize physics |
| Unfair difficulty | smooth scaling   |

---

# 15. Final Design Principle

Blastrix is about:

> **“Controlled destruction at high speed.”**

Everything must support:

* speed
* impact
* satisfaction

---
