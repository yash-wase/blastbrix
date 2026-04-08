import { BallSystem } from './BallSystem';
import { BlockSystem } from './BlockSystem';

export class CollisionSystem {
  private ballSystem: BallSystem;
  private blockSystem: BlockSystem;
  private width: number;

  constructor(ballSystem: BallSystem, blockSystem: BlockSystem, width: number) {
    this.ballSystem = ballSystem;
    this.blockSystem = blockSystem;
    this.width = width;
  }

  public update(_dt: number, _containerHeight: number): {ball: any, block: any}[] {
    let triggered: {ball: any, block: any}[] = [];

    // 1. Wall Collisions
    for (let i = 0; i < this.ballSystem.balls.length; i++) {
        const b = this.ballSystem.balls[i];
        if (!b.active) continue;

        if (b.pos.x - b.radius < 0) {
            b.pos.x = b.radius;
            b.vel.x = Math.abs(b.vel.x);
        } else if (b.pos.x + b.radius > this.width) {
            b.pos.x = this.width - b.radius;
            b.vel.x = -Math.abs(b.vel.x);
        }

        if (b.pos.y - b.radius < 0) {
            b.pos.y = b.radius;
            b.vel.y = Math.abs(b.vel.y);
        }

        // 2. Block Collisions
        for (let j = 0; j < this.blockSystem.blocks.length; j++) {
            const block = this.blockSystem.blocks[j];
            if (!block.active) continue;

            const rect = this.blockSystem.getRect(block);

            if (this.checkBallBlockCollision(b, block, rect)) {
                if (block.type !== 0) { // Holographic trigger
                    block.active = false;
                    triggered.push({ball: b, block: block});
                } else {
                    block.hit();
                }
            }
        }
    }
    
    return triggered;
  }

  private checkBallBlockCollision(ball: any, block: any, rect: any): boolean {
    const rx = rect.x;
    const ry = rect.y;
    const rw = rect.width;
    const rh = rect.height;

    // Find closest point on rect to circle center
    const testX = Math.max(rx, Math.min(ball.pos.x, rx + rw));
    const testY = Math.max(ry, Math.min(ball.pos.y, ry + rh));

    const distX = ball.pos.x - testX;
    const distY = ball.pos.y - testY;
    const distance = Math.sqrt((distX*distX) + (distY*distY));

    if (distance <= ball.radius) {
        // Collision happened
        if (block.type !== 0) {
            return true; // Holographic pass-through!
        }
        
        const overlap = ball.radius - distance;
        
        if (distance > 0) {
            // Push out
            const nx = distX / distance;
            const ny = distY / distance;
            
            ball.pos.x += nx * overlap;
            ball.pos.y += ny * overlap;

            // Reflect only if moving towards block
            const dot = ball.vel.x * nx + ball.vel.y * ny;
            if (dot < 0) {
                ball.vel.x -= 2 * dot * nx;
                ball.vel.y -= 2 * dot * ny;
            }
        } else {
             // perfectly inside, push out based on closest edge
             const dLeft = Math.abs(ball.pos.x - rx);
             const dRight = Math.abs(ball.pos.x - (rx + rw));
             const dTop = Math.abs(ball.pos.y - ry);
             const dBottom = Math.abs(ball.pos.y - (ry + rh));
             
             const minD = Math.min(dLeft, dRight, dTop, dBottom);
             
             if (minD === dTop) {
                 ball.pos.y = ry - ball.radius;
                 ball.vel.y = -Math.abs(ball.vel.y);
             } else if (minD === dBottom) {
                 ball.pos.y = ry + rh + ball.radius;
                 ball.vel.y = Math.abs(ball.vel.y);
             } else if (minD === dLeft) {
                 ball.pos.x = rx - ball.radius;
                 ball.vel.x = -Math.abs(ball.vel.x);
             } else {
                 ball.pos.x = rx + rw + ball.radius;
                 ball.vel.x = Math.abs(ball.vel.x);
             }
        }
        
        // ensure minimum y-velocity to prevent infinite horizontal bounces
        if (Math.abs(ball.vel.y) < 100) {
             ball.vel.y = ball.vel.y > 0 ? 100 : -100;
             const scale = 1000 / ball.vel.length();
             ball.vel = ball.vel.mult(scale);
        }

        return true;
    }
    return false;
  }
}
