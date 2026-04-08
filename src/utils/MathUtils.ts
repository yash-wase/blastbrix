export class Vector2 {
  constructor(public x: number, public y: number) {}

  add(v: Vector2): Vector2 {
    return new Vector2(this.x + v.x, this.y + v.y);
  }

  sub(v: Vector2): Vector2 {
    return new Vector2(this.x - v.x, this.y - v.y);
  }

  mult(scalar: number): Vector2 {
    return new Vector2(this.x * scalar, this.y * scalar);
  }

  length(): number {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }

  normalize(): Vector2 {
    const len = this.length();
    if (len === 0) return new Vector2(0, 0);
    return new Vector2(this.x / len, this.y / len);
  }

  dot(v: Vector2): number {
    return this.x * v.x + this.y * v.y;
  }
  
  clone(): Vector2 {
    return new Vector2(this.x, this.y);
  }
  
  copy(v: Vector2): void {
      this.x = v.x;
      this.y = v.y;
  }
}

// Global collision constants
export const CANVAS_WIDTH = 500; // max logical width
// logical height depends on aspect ratio but we can keep it dynamic
