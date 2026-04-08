import { Vector2 } from '../utils/MathUtils';

export class InputController {
  private canvas: HTMLCanvasElement;
  public isDragging: boolean = false;
  public startPos: Vector2 = new Vector2(0, 0);
  public currentPos: Vector2 = new Vector2(0, 0);
  
  // Callbacks
  public onDragStart: ((pos: Vector2) => void) | null = null;
  public onDrag: ((pos: Vector2) => void) | null = null;
  public onDragEnd: (() => void) | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.bindEvents();
  }

  private bindEvents() {
    this.canvas.addEventListener('mousedown', this.handleStart.bind(this));
    this.canvas.addEventListener('mousemove', this.handleMove.bind(this));
    window.addEventListener('mouseup', this.handleEnd.bind(this));

    this.canvas.addEventListener('touchstart', (e) => this.handleStart(e.touches[0]), { passive: false });
    this.canvas.addEventListener('touchmove', (e) => { e.preventDefault(); this.handleMove(e.touches[0]); }, { passive: false });
    window.addEventListener('touchend', this.handleEnd.bind(this));
  }

  private getMousePos(evt: MouseEvent | Touch): Vector2 {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    return new Vector2(
      (evt.clientX - rect.left) * dpr,
      (evt.clientY - rect.top) * dpr
    );
  }

  private handleStart(evt: MouseEvent | Touch) {
    this.isDragging = true;
    this.startPos = this.getMousePos(evt);
    this.currentPos = this.startPos.clone();
    if (this.onDragStart) this.onDragStart(this.currentPos);
  }

  private handleMove(evt: MouseEvent | Touch) {
    if (!this.isDragging) return;
    this.currentPos = this.getMousePos(evt);
    if (this.onDrag) this.onDrag(this.currentPos);
  }

  private handleEnd() {
    if (!this.isDragging) return;
    this.isDragging = false;
    if (this.onDragEnd) this.onDragEnd();
  }
}
