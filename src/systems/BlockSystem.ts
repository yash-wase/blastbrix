
export enum BlockType {
  NORMAL,
  H_BLASTER,
  V_BLASTER,
  MULT_2X,
  MULT_3X,
  ADD_5
}

export class Block {
  public row: number;
  public col: number;
  public hp: number;
  public active: boolean = true;
  public type: BlockType;
  
  // We compute actual screen coordinates during rendering
  constructor(row: number, col: number, hp: number, type: BlockType = BlockType.NORMAL) {
    this.row = row;
    this.col = col;
    this.hp = hp;
    this.type = type;
  }

  public hit() {
    this.hp--;
    // trigger flash, etc.
    if (this.hp <= 0) {
      this.active = false;
    }
  }
}

export class BlockSystem {
  public blocks: Block[] = [];
  public rows: number = 10;
  public cols: number = 7;
  public blockWidth: number = 0;
  public blockHeight: number = 0;
  public padding: number = 0;
  public startY: number = 100;

  constructor() {}

  public setGridSize(screenWidth: number) {
      // Tightly packed rectangular bricks
      this.blockWidth = screenWidth / this.cols;
      this.blockHeight = this.blockWidth * 0.6;
  }

  public spawnRow(hp: number) {
    for (let i = 0; i < this.blocks.length; i++) {
        this.blocks[i].row++;
    }

    const columnsToSpawn = [0, 1, 2, 3, 4, 5, 6].sort(() => 0.5 - Math.random()).slice(0, Math.floor(Math.random() * 4) + 2);
    
    // Determine if we spawn a powerup this row
    let powerupType = BlockType.NORMAL;
    if (Math.random() < 0.2) { // 20% chance
        const types = [BlockType.H_BLASTER, BlockType.V_BLASTER, BlockType.MULT_2X, BlockType.MULT_3X, BlockType.ADD_5];
        powerupType = types[Math.floor(Math.random() * types.length)];
    }

    let powerupPlaced = false;
    for (let c of columnsToSpawn) {
        if (!powerupPlaced && powerupType !== BlockType.NORMAL) {
            this.blocks.push(new Block(0, c, 1, powerupType));
            powerupPlaced = true;
        } else {
            this.blocks.push(new Block(0, c, hp, BlockType.NORMAL));
        }
    }
  }

  public getMaxRow(): number {
      let max = -1;
      for (let b of this.blocks) {
          if (b.active && b.row > max) max = b.row;
      }
      return max;
  }

  public getRect(block: Block) {
      const x = block.col * this.blockWidth;
      const y = this.startY + block.row * this.blockHeight;
      // Subtracting 1 from width/height physically here for rendering could create a 1px border gap, 
      // but PRD specifies "tightly fixed with no gaps in between them". We just use exact rects.
      return { x, y, width: this.blockWidth, height: this.blockHeight };
  }

  public draw(ctx: CanvasRenderingContext2D) {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 20px "Inter"';

      for (let i = 0; i < this.blocks.length; i++) {
          const b = this.blocks[i];
          if (!b.active) continue;

          const rect = this.getRect(b);

          if (b.type === BlockType.NORMAL) {
              // Color mapping depending on HP
              let color = '';
              if (b.hp < 40) color = '#4facfe';
              else if (b.hp < 100) color = '#f0932b';
              else color = '#eb4d4b';

              ctx.strokeRect(rect.x, rect.y, rect.width, rect.height); // give internal visual separation line
              
              ctx.shadowBlur = 10;
              ctx.shadowColor = color;
              ctx.fillStyle = color;

              ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
              
              // Outer stroke for visibility of distinct blocks when packed perfectly tight
              ctx.strokeStyle = '#07073b'; // same as bg to simulate bevel/seam safely inside rendering without altering mechanics
              ctx.lineWidth = 2;
              ctx.strokeRect(rect.x + 1, rect.y + 1, rect.width - 2, rect.height - 2);
              
              ctx.shadowBlur = 0;

              // Render text
              ctx.fillStyle = '#ffffff';
              ctx.font = 'bold 20px Arial';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(b.hp.toString(), rect.x + rect.width / 2, rect.y + rect.height / 2);
          } else {
              // Powerup styling: Circular icon
              const cx = rect.x + rect.width / 2;
              const cy = rect.y + rect.height / 2;
              const radius = Math.min(rect.width, rect.height) / 2 - 4;

              ctx.beginPath();
              ctx.arc(cx, cy, radius, 0, Math.PI * 2);
              
              ctx.shadowBlur = 15;
              ctx.shadowColor = '#00ffc4'; // Cyan neon glow indicating special power
              ctx.fillStyle = 'rgba(0, 255, 196, 0.15)'; // Highly transparent inner
              ctx.fill();
              
              ctx.strokeStyle = '#00ffc4';
              ctx.lineWidth = 2;
              ctx.stroke();

              ctx.shadowBlur = 0;

              let symbol = '';
              if (b.type === BlockType.H_BLASTER) symbol = '↔';
              else if (b.type === BlockType.V_BLASTER) symbol = '↕';
              else if (b.type === BlockType.MULT_2X) symbol = '×2';
              else if (b.type === BlockType.MULT_3X) symbol = '×3';
              else if (b.type === BlockType.ADD_5) symbol = '+5';
              
              ctx.fillStyle = '#ffffff';
              ctx.font = 'bold 16px sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(symbol, cx, cy);
          }
      }
  }

  public checkGameOver(maxRows: number): boolean {
     return this.blocks.some(b => b.active && b.row >= maxRows);
  }
}
