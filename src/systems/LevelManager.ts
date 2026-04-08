import { BlockSystem } from './BlockSystem';
import { BallSystem } from './BallSystem';

export class LevelManager {
  public level: number = 1;
  public blockSystem: BlockSystem;
  public ballSystem: BallSystem;

  public addedBallsGlobal: number = 0;
  public bonusTurnBalls: number = 0;

  constructor(blockSystem: BlockSystem, ballSystem: BallSystem) {
    this.blockSystem = blockSystem;
    this.ballSystem = ballSystem;
  }

  public getBaseHP(): number {
    // Scaling Model
    // 1-10: 40-60
    // 10-30: 60-120
    // 30+: 120-300+
    
    // Smooth scaling logic
    const scale =  40 + (this.level * 2) + Math.pow(this.level, 1.2);
    return Math.floor(scale);
  }

  public getBallCount(): number {
      return 60 + Math.floor(this.level / 2) + this.addedBallsGlobal + this.bonusTurnBalls;
  }

  public nextLevel() {
    this.level++;
    this.blockSystem.spawnRow(this.getBaseHP());
  }

  public startFirstLevel() {
      this.level = 1;
      this.addedBallsGlobal = 0;
      this.bonusTurnBalls = 0;
      this.blockSystem.blocks = [];
      this.blockSystem.spawnRow(this.getBaseHP());
  }
}
