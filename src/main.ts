import { GameScene } from './core/GameScene';

const appContainer = document.getElementById('app') as HTMLDivElement;
const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d');

let gameScene: GameScene;

function initViewport() {
    if (!appContainer || !canvas) return;

    const rect = appContainer.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    
    // Scale all drawing operations by dpr so we can work in logical CSS coordinate space
    if (ctx) {
        ctx.scale(dpr, dpr);
    }
    
    if (gameScene) {
        // resizeData now expects pure physical css bounds due to dpr scaling internally by context
        // wait, I passed dpr internally in GameScene. width = cssWidth / dpr. 
        // If ctx is already scaled, then width should just be rect.width!
        // I will change the logic: we pass rect.width to GameScene.
        gameScene.resizeData(canvas.width, canvas.height); // GameScene parses dpr dynamically!
    }
}

// Ensure setup correctly size on load and resize
window.addEventListener('resize', initViewport);
initViewport();

// Start Game
gameScene = new GameScene(canvas);
initViewport(); // Update bounds first
gameScene.start();

