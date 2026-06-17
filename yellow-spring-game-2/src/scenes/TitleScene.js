import { SceneTransitionSystem } from '../systems/SceneTransitionSystem.js';

export class TitleScene extends Phaser.Scene {
  constructor() {
    super('TitleScene');
  }

  create() {
    this.hasStarted = false;
    this.registry.set('memories', []);
    this.registry.set('finalChoice', null);

    this.add.image(480, 270, 'bg_ending_reference').setDisplaySize(960, 540);
    this.add.rectangle(480, 270, 960, 540, 0x07111f, 0.42);

    this.transition = new SceneTransitionSystem(this);
    this.transition.fadeIn();

    this.createSparkles();

    this.add.text(480, 140, '노란 봄의 끝에서', {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '48px',
      fontStyle: '900',
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 7
    }).setOrigin(0.5);

    this.add.text(480, 202, '둘만의 봄을 찾아 걷는 짧은 이야기', {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '22px',
      color: '#fff4bf',
      stroke: '#000000',
      strokeThickness: 4
    }).setOrigin(0.5);

    const startBg = this.add.rectangle(480, 310, 230, 62, 0xffd75a, 1)
      .setStrokeStyle(3, 0xffffff, 0.45)
      .setInteractive({ useHandCursor: true });

    const startText = this.add.text(480, 310, '시작하기', {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '25px',
      fontStyle: 'bold',
      color: '#263047'
    }).setOrigin(0.5);

    startBg.on('pointerover', () => startBg.setFillStyle(0xffe990));
    startBg.on('pointerout', () => startBg.setFillStyle(0xffd75a));
    startBg.on('pointerdown', () => this.startGame());

    this.add.text(480, 390, 'iPhone: 하단 버튼 / PC: 방향키 + Space', {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '16px',
      color: '#d9e7ff'
    }).setOrigin(0.5);

    this.input.keyboard.once('keydown-SPACE', () => this.startGame());
    this.input.keyboard.once('keydown-ENTER', () => this.startGame());

    this.input.once('pointerdown', () => this.startGame());

    this.domStartHandler = () => this.startGame();
    window.addEventListener('request-game-start', this.domStartHandler);
  }

  createSparkles() {
    for (let i = 0; i < 28; i++) {
      const sparkle = this.add.image(
        Phaser.Math.Between(60, 900),
        Phaser.Math.Between(40, 470),
        'sparkle'
      ).setAlpha(0.6).setScale(Phaser.Math.FloatBetween(0.35, 0.9));

      this.tweens.add({
        targets: sparkle,
        y: sparkle.y - Phaser.Math.Between(8, 28),
        alpha: 0.1,
        duration: Phaser.Math.Between(1300, 2600),
        yoyo: true,
        repeat: -1,
        delay: Phaser.Math.Between(0, 900)
      });
    }
  }

  startGame() {
    if (this.hasStarted) return;
    this.hasStarted = true;

    window.dispatchEvent(new CustomEvent('game-started'));

    if (this.domStartHandler) {
      window.removeEventListener('request-game-start', this.domStartHandler);
      this.domStartHandler = null;
    }

    this.transition.fadeTo(() => this.scene.start('StoryScene', { sceneIndex: 0 }));
  }
}
