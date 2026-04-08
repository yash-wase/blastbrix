import { Vector2 } from '../utils/MathUtils';

export class Ball {
  public pos: Vector2;
  public vel: Vector2;
  public active: boolean;
  public radius: number = 4;

  constructor() {
    this.pos = new Vector2(0, 0);
    this.vel = new Vector2(0, 0);
    this.active = false;
  }
}

export class BallSystem {
  public balls: Ball[] = [];
  public maxBalls: number = 60;
  
  private speed: number = 1000;
  private spawnInterval: number = 0.04; // ~40ms
  
  public isSpawning: boolean = false;
  private spawnTimer: number = 0;
  private ballsSpawnedThisTurn: number = 0;
  private currentSpawnDirection: Vector2 = new Vector2(0, -1);
  public launchOrigin: Vector2 = new Vector2(0, 0);

  public speedMultiplier: number = 1;
  public firstDropPos: Vector2 | null = null;

  constructor() {
    // Fill pool
    for (let i = 0; i < 200; i++) {
        this.balls.push(new Ball());
    }
  }

  public startTurn(ballCount: number, direction: Vector2, origin: Vector2) {
    this.maxBalls = ballCount;
    this.isSpawning = true;
    this.ballsSpawnedThisTurn = 0;
    this.spawnTimer = 0;
    this.currentSpawnDirection = direction;
    this.launchOrigin = origin.clone();
    this.firstDropPos = null;
    this.speedMultiplier = 1;
  }

  public update(dt: number, containerHeight: number) {
    // Spawning logic
    if (this.isSpawning) {
      this.spawnTimer += dt;
      if (this.spawnTimer >= this.spawnInterval) {
        this.spawnTimer = 0;
        this.spawnBall();
        this.ballsSpawnedThisTurn++;
        
        if (this.ballsSpawnedThisTurn >= this.maxBalls) {
          this.isSpawning = false;
        }
      }
    }

    // Move balls
    for (let i = 0; i < this.balls.length; i++) {
      const b = this.balls[i];
      if (!b.active) continue;

      b.pos.x += b.vel.x * dt * this.speedMultiplier;
      b.pos.y += b.vel.y * dt * this.speedMultiplier;

      // Detect ball return
      if (b.pos.y >= containerHeight - 10 && b.vel.y > 0) {
        b.active = false;
        
        // Mark first drop position if not set
        if (!this.firstDropPos) {
           // We place the next drop position on the bottom floor where it hits
           this.firstDropPos = new Vector2(b.pos.x, containerHeight - 10);
        }
      }
    }
  }

  private spawnBall() {
    const b = this.balls.find(ball => !ball.active);
    if (!b) return; // Pool empty (shouldn't happen)

    b.active = true;
    b.pos.copy(this.launchOrigin);
    b.vel = this.currentSpawnDirection.mult(this.speed);
  }

  public draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = '#f1c40f'; // Yellow balls
    for (let i = 0; i < this.balls.length; i++) {
      const b = this.balls[i];
      if (!b.active) continue;

      ctx.beginPath();
      ctx.arc(b.pos.x, b.pos.y, b.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  public areAllBallsReturned(): boolean {
      if (this.isSpawning) return false;
      return this.balls.every(b => !b.active);
  }

  public forceRecallAll() {
      for (let b of this.balls) b.active = false;
      this.isSpawning = false;
  }

  public createExtraBall(pos: Vector2, vel: Vector2) {
      let b = this.balls.find(ball => !ball.active);
      if (!b) {
          b = new Ball();
          this.balls.push(b);
      }
      b.active = true;
      b.pos.copy(pos);
      // Give small random spread to prevent perfect overlap if stacked
      const angleOffsets = (Math.random() - 0.5) * 0.05;
      const cos = Math.cos(angleOffsets);
      const sin = Math.sin(angleOffsets);
      b.vel.x = vel.x * cos - vel.y * sin;
      b.vel.y = vel.x * sin + vel.y * cos;
  }
}
