import { GAME_WIDTH, GAME_HEIGHT } from './config.js';
import { BootScene } from './scenes/BootScene.js';
import { PreloadScene } from './scenes/PreloadScene.js';
import { TitleScene } from './scenes/TitleScene.js';
import { StoryScene } from './scenes/StoryScene.js';
import { EndingScene } from './scenes/EndingScene.js';
import { CreditScene } from './scenes/CreditScene.js';

const config = {
  type: Phaser.AUTO,
  parent: 'game-root',
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: '#07111f',
  pixelArt: false,
  roundPixels: true,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: GAME_WIDTH,
    height: GAME_HEIGHT
  },
  render: {
    antialias: true,
    pixelArt: false,
    powerPreference: 'high-performance'
  },
  scene: [
    BootScene,
    PreloadScene,
    TitleScene,
    StoryScene,
    EndingScene,
    CreditScene
  ]
};

window.addEventListener('touchmove', event => event.preventDefault(), { passive: false });

window.game = new Phaser.Game(config);


const requestGameStart = () => {
  window.dispatchEvent(new CustomEvent('request-game-start'));
};

const hideDomStart = () => {
  const overlay = document.getElementById('dom-start-overlay');
  if (overlay) overlay.classList.add('hidden');
  document.body.classList.add('game-started');
};

window.addEventListener('game-started', hideDomStart);

const startButton = document.getElementById('dom-start-button');
const startOverlay = document.getElementById('dom-start-overlay');

if (startButton) {
  startButton.addEventListener('touchstart', event => {
    event.preventDefault();
    requestGameStart();
  }, { passive: false });
  startButton.addEventListener('click', event => {
    event.preventDefault();
    requestGameStart();
  });
}

if (startOverlay) {
  startOverlay.addEventListener('touchstart', event => {
    if (event.target && event.target.id === 'dom-start-button') return;
    event.preventDefault();
    requestGameStart();
  }, { passive: false });
}
