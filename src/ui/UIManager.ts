export class UIManager {
  private scoreEl: HTMLElement;
  private levelEl: HTMLElement;
  private gameOverScreen: HTMLElement;
  private finalScoreEl: HTMLElement;
  private bestScoreEl: HTMLElement;
  private restartBtn: HTMLButtonElement;
  private speedBtn: HTMLButtonElement;
  private recallBtn: HTMLButtonElement;

  private score: number = 0;
  private bestScore: number = 0;

  constructor() {
    this.scoreEl = document.getElementById('score-display')!;
    this.levelEl = document.getElementById('level-display')!;
    this.gameOverScreen = document.getElementById('game-over-screen')!;
    this.finalScoreEl = document.getElementById('final-score')!;
    this.bestScoreEl = document.getElementById('best-score')!;
    this.restartBtn = document.getElementById('restart-btn') as HTMLButtonElement;
    this.speedBtn = document.getElementById('speed-btn') as HTMLButtonElement;
    this.recallBtn = document.getElementById('recall-btn') as HTMLButtonElement;
    
    // Load best score
    const saved = localStorage.getItem('blastbrix_best');
    if (saved) {
        this.bestScore = parseInt(saved, 10);
    }
  }

  public bindRestart(callback: () => void) {
      this.restartBtn.addEventListener('click', callback);
      this.restartBtn.addEventListener('touchstart', (e) => {
          e.preventDefault();
          callback();
      });
  }

  public bindControls(onSpeedUp: () => void, onRecall: () => void) {
      this.speedBtn.addEventListener('click', onSpeedUp);
      this.speedBtn.addEventListener('touchstart', (e) => { e.preventDefault(); onSpeedUp(); });

      this.recallBtn.addEventListener('click', onRecall);
      this.recallBtn.addEventListener('touchstart', (e) => { e.preventDefault(); onRecall(); });
  }

  public updateScore(points: number) {
      this.score += points;
      this.scoreEl.innerText = `Score: ${this.score}`;
  }

  public updateLevel(level: number) {
      this.levelEl.innerText = `Level: ${level}`;
  }

  public showGameOver() {
    if (this.score > this.bestScore) {
        this.bestScore = this.score;
        localStorage.setItem('blastbrix_best', this.bestScore.toString());
    }

    this.finalScoreEl.innerText = this.score.toString();
    this.bestScoreEl.innerText = this.bestScore.toString();
    this.gameOverScreen.classList.remove('hidden');
  }

  public hideGameOver() {
      this.gameOverScreen.classList.add('hidden');
  }

  public resetScore() {
      this.score = 0;
      this.updateScore(0);
  }
}
