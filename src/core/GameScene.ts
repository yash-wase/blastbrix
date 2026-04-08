import { TurnManager, GameState } from './TurnManager';
import { InputController } from '../systems/InputController';
import { AimSystem } from '../systems/AimSystem';
import { BallSystem } from '../systems/BallSystem';
import { BlockSystem, BlockType } from '../systems/BlockSystem';
import { CollisionSystem } from '../systems/CollisionSystem';
import { LevelManager } from '../systems/LevelManager';
import { UIManager } from '../ui/UIManager';
import { Vector2 } from '../utils/MathUtils';

export class GameScene {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private turnManager: TurnManager;
  
  private input: InputController;
  private aimSystem: AimSystem;
  private ballSystem: BallSystem;
  private blockSystem: BlockSystem;
  private collisionSystem: CollisionSystem;
  private levelManager: LevelManager;
  private uiManager: UIManager;

  private lastTime: number = 0;

  public width: number = 0;
  public height: number = 0;
  private launchOrigin: Vector2 = new Vector2(0, 0);

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error("Could not initialize 2D context");
    this.ctx = ctx;

    this.uiManager = new UIManager();
    this.turnManager = new TurnManager();
    this.turnManager.onStateChange = this.onStateChange.bind(this);
    
    this.input = new InputController(canvas);
    this.blockSystem = new BlockSystem();
    this.ballSystem = new BallSystem();
    this.collisionSystem = new CollisionSystem(this.ballSystem, this.blockSystem, this.width);
    this.levelManager = new LevelManager(this.blockSystem, this.ballSystem);
    
    this.launchOrigin = new Vector2(this.width / 2, this.height - 20);
    this.aimSystem = new AimSystem(this.launchOrigin, this.width);

    this.bindInputs();
    this.uiManager.bindRestart(this.restartGame.bind(this));
    this.uiManager.bindControls(
        () => {
            if (this.turnManager.is(GameState.SHOOTING) || this.turnManager.is(GameState.RESOLVING)) {
                this.ballSystem.speedMultiplier = 2;
            }
        },
        () => {
            if (this.turnManager.is(GameState.SHOOTING) || this.turnManager.is(GameState.RESOLVING)) {
                this.ballSystem.forceRecallAll();
            }
        }
    );
    
    this.resizeData(this.canvas.width, this.canvas.height);
  }

  public resizeData(cssWidth: number, cssHeight: number) {
    const dpr = window.devicePixelRatio || 1;
    this.width = cssWidth / dpr;
    this.height = cssHeight / dpr;

    this.launchOrigin = new Vector2(this.width / 2, this.height - 10);
    this.aimSystem.setOrigin(this.launchOrigin);
    this.aimSystem.setCanvasWidth(this.width);
    this.blockSystem.setGridSize(this.width);
    
    (this.collisionSystem as any).width = this.width;
  }

  private bindInputs() {
    this.input.onDragStart = () => {
      if (this.turnManager.is(GameState.IDLE)) {
        this.turnManager.changeState(GameState.AIMING);
      }
    };

    this.input.onDrag = () => {
      if (this.turnManager.is(GameState.AIMING)) {
        this.aimSystem.updateAim(this.input.startPos, this.input.currentPos);
      }
    };

    this.input.onDragEnd = () => {
      if (this.turnManager.is(GameState.AIMING)) {
        if (this.aimSystem.isAiming) {
            this.turnManager.changeState(GameState.SHOOTING);
        } else {
            this.turnManager.changeState(GameState.IDLE);
        }
      }
    };
  }

  public start() {
    this.restartGame();
    this.lastTime = performance.now();
    this.loop(this.lastTime);
  }

  private restartGame() {
      this.uiManager.hideGameOver();
      this.uiManager.resetScore();
      
      this.levelManager.startFirstLevel();
      this.uiManager.updateLevel(this.levelManager.level);
      
      for(let b of this.ballSystem.balls) b.active = false;
      this.aimSystem.isAiming = false;
      this.launchOrigin = new Vector2(this.width / 2, this.height - 10);
      this.aimSystem.setOrigin(this.launchOrigin);
      
      this.turnManager.changeState(GameState.IDLE);
  }

  private onStateChange(_oldState: GameState, newState: GameState) {
    if (newState === GameState.SHOOTING) {
      this.aimSystem.isAiming = false; // Hide aim
      const count = this.levelManager.getBallCount();
      this.ballSystem.startTurn(count, this.aimSystem.aimDirection, this.launchOrigin);
    } 
    else if (newState === GameState.NEXT_TURN) {
      if (this.ballSystem.firstDropPos) {
          this.launchOrigin.copy(this.ballSystem.firstDropPos);
          this.aimSystem.setOrigin(this.launchOrigin);
      }
      
      const maxRow = this.blockSystem.getMaxRow();
      if (maxRow !== -1 && maxRow <= this.blockSystem.rows - 5) {
          this.blockSystem.spawnRow(this.levelManager.getBaseHP());
          this.levelManager.nextLevel();
          this.levelManager.bonusTurnBalls = 120;
      } else {
          this.levelManager.bonusTurnBalls = 0;
          this.levelManager.nextLevel();
      }
      
      this.uiManager.updateLevel(this.levelManager.level);
      this.uiManager.updateScore(10 * this.levelManager.level);

      if (this.blockSystem.checkGameOver(this.blockSystem.rows)) {
          this.uiManager.showGameOver();
      } else {
          this.turnManager.changeState(GameState.IDLE);
      }
    }
  }

  private loop(time: number) {
    const deltaTime = (time - this.lastTime) / 1000;
    this.lastTime = time;

    this.update(deltaTime);
    this.draw();

    requestAnimationFrame(this.loop.bind(this));
  }

  private update(dt: number) {
    if (this.turnManager.is(GameState.SHOOTING)) {
        if (!this.ballSystem.isSpawning) {
            this.turnManager.changeState(GameState.RESOLVING);
        }
    }

    if (this.turnManager.is(GameState.SHOOTING) || this.turnManager.is(GameState.RESOLVING)) {
        this.ballSystem.update(dt, this.height);
        const triggered = this.collisionSystem.update(dt, this.height);
        
        for (let t of triggered) {
             const b = t.ball;
             const block = t.block;
             if (block.type === BlockType.H_BLASTER) {
                  for (let other of this.blockSystem.blocks) {
                       if (other.active && other.type === BlockType.NORMAL && other.row === block.row) {
                             other.hit();
                       }
                  }
             } else if (block.type === BlockType.V_BLASTER) {
                  for (let other of this.blockSystem.blocks) {
                       if (other.active && other.type === BlockType.NORMAL && other.col === block.col) {
                             other.hit();
                       }
                  }
             } else if (block.type === BlockType.MULT_2X) {
                 this.ballSystem.createExtraBall(b.pos, b.vel);
             } else if (block.type === BlockType.MULT_3X) {
                 this.ballSystem.createExtraBall(b.pos, b.vel);
                 this.ballSystem.createExtraBall(b.pos, b.vel);
             } else if (block.type === BlockType.ADD_5) {
                 this.levelManager.addedBallsGlobal += 5;
             }
        }

        if (this.turnManager.is(GameState.RESOLVING) && this.ballSystem.areAllBallsReturned()) {
            this.turnManager.changeState(GameState.NEXT_TURN);
        }
    }
  }

  private draw() {
    this.ctx.fillStyle = '#07073b';
    this.ctx.fillRect(0, 0, this.width, this.height);

    this.blockSystem.draw(this.ctx);
    if (this.turnManager.is(GameState.AIMING)) {
        this.aimSystem.draw(this.ctx, this.blockSystem, this.ballSystem);
    }
    
    // Draw ball spawn point origin when idle
    if (this.turnManager.is(GameState.IDLE) || this.turnManager.is(GameState.AIMING)) {
        this.ctx.fillStyle = '#ffffff';
        this.ctx.beginPath();
        this.ctx.arc(this.launchOrigin.x, this.launchOrigin.y, 6, 0, Math.PI * 2);
        this.ctx.fill();
    }

    this.ballSystem.draw(this.ctx);
  }
}

