import { Vector2 } from '../utils/MathUtils';

export class AimSystem {
  public aimDirection: Vector2 = new Vector2(0, -1);
  public isAiming: boolean = false;

  private launchOrigin: Vector2;
  private canvasWidth: number;

  constructor(origin: Vector2, canvasWidth: number) {
    this.launchOrigin = origin;
    this.canvasWidth = canvasWidth;
  }

  public setCanvasWidth(w: number) {
     this.canvasWidth = w;
  }

  public setOrigin(origin: Vector2) {
    this.launchOrigin = origin;
  }

  public updateAim(_dragStart: Vector2, dragCurrent: Vector2) {
    let dir = dragCurrent.sub(this.launchOrigin);
    
    if (dir.length() > 5) {
      if (dir.y === 0 && dir.x === 0) dir.y = -1;
      
      if (dir.y > -0.05) {
         dir.y = -0.05;
      }
      
      this.aimDirection = dir.normalize();
      this.isAiming = true;
    } else {
      this.isAiming = false;
    }
  }

  public draw(ctx: CanvasRenderingContext2D, blockSystem?: any, ballSystem?: any) {
    if (!this.isAiming) return;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(this.launchOrigin.x, this.launchOrigin.y);
    
    const dx = this.aimDirection.x;
    const dy = this.aimDirection.y; 
    
    // Total ray parameter length
    const length = 2000;
    let t_first = length / Math.sqrt(dx*dx + dy*dy);
    let hitNormal = { x: 0, y: 0 };

    const radius = ballSystem && ballSystem.balls.length > 0 ? ballSystem.balls[0].radius : 4;
    const ox = this.launchOrigin.x;
    const oy = this.launchOrigin.y;

    // 1. Raycast against Walls
    if (dx < 0) {
        let t = (radius - ox) / dx;
        if (t > 0 && t < t_first) { t_first = t; hitNormal = {x: 1, y: 0}; }
    } else if (dx > 0) {
        let t = (this.canvasWidth - radius - ox) / dx;
        if (t > 0 && t < t_first) { t_first = t; hitNormal = {x: -1, y: 0}; }
    }
    
    if (dy < 0) {
        let t = (radius - oy) / dy;
        if (t > 0 && t < t_first) { t_first = t; hitNormal = {x: 0, y: 1}; }
    }

    // 2. Raycast against Blocks (AABBs expanded by ball radius)
    if (blockSystem) {
        for (let b of blockSystem.blocks) {
            if (!b.active || b.type !== 0) continue; // Ignore powerups from raycast trajectory
            const rect = blockSystem.getRect(b);
            
            const minX = rect.x - radius;
            const maxX = rect.x + rect.width + radius;
            const minY = rect.y - radius;
            const maxY = rect.y + rect.height + radius;

            let tmin = -Infinity, tmax = Infinity;

            if (dx !== 0) {
                const tx1 = (minX - ox) / dx;
                const tx2 = (maxX - ox) / dx;
                tmin = Math.max(tmin, Math.min(tx1, tx2));
                tmax = Math.min(tmax, Math.max(tx1, tx2));
            } else if (ox < minX || ox > maxX) continue;

            if (dy !== 0) {
                const ty1 = (minY - oy) / dy;
                const ty2 = (maxY - oy) / dy;
                tmin = Math.max(tmin, Math.min(ty1, ty2));
                tmax = Math.min(tmax, Math.max(ty1, ty2));
            } else if (oy < minY || oy > maxY) continue;

            if (tmax >= tmin && tmin > 0 && tmin < t_first) {
                t_first = tmin;
                const hitX = ox + dx * tmin;
                const hitY = oy + dy * tmin;
                
                const eps = 1.0;
                if (Math.abs(hitX - minX) < eps) hitNormal = {x: -1, y: 0};
                else if (Math.abs(hitX - maxX) < eps) hitNormal = {x: 1, y: 0};
                else if (Math.abs(hitY - minY) < eps) hitNormal = {x: 0, y: -1};
                else if (Math.abs(hitY - maxY) < eps) hitNormal = {x: 0, y: 1};
                else hitNormal = {x: -dx, y: -dy};
            }
        }
    }

    const hitX = ox + dx * t_first;
    const hitY = oy + dy * t_first;
    ctx.lineTo(hitX, hitY);
    
    // Draw 1st bounce remainder
    const t_max = length / Math.sqrt(dx*dx + dy*dy);
    if (t_first < t_max && (hitNormal.x !== 0 || hitNormal.y !== 0)) {
        const remaining_t = t_max - t_first;
        
        // Reflection
        const dot = dx * hitNormal.x + dy * hitNormal.y;
        const rdx = dx - 2 * dot * hitNormal.x;
        const rdy = dy - 2 * dot * hitNormal.y;
        
        ctx.lineTo(hitX + rdx * remaining_t, hitY + rdy * remaining_t);
    }

    ctx.setLineDash([15, 15]);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();
  }
}



