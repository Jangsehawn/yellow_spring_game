import { MEMORIES } from '../data/memories.js';
import { SceneTransitionSystem } from '../systems/SceneTransitionSystem.js';

export class EndingScene extends Phaser.Scene {
  constructor() {
    super('EndingScene');
  }

  create() {
    document.body.classList.add('game-started');
    this.add.image(480, 270, 'bg_ending_reference').setDisplaySize(960, 540);
    this.add.rectangle(480, 270, 960, 540, 0x000000, 0.30);

    this.transition = new SceneTransitionSystem(this);
    this.transition.fadeIn(0xffffff);

    this.createSparkles();

    this.add.text(480, 118, '노란 봄의 끝에서', {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '46px',
      fontStyle: '900',
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 8
    }).setOrigin(0.5);

    const finalChoice = this.registry.get('finalChoice');
    const choiceLine = finalChoice === 'success_path'
      ? '성공을 향해 걷더라도, 사랑을 뒤에 두지 않기로 했다.'
      : '가장 소중한 시간을 지키기로 했다.';

    this.add.text(480, 176, choiceLine, {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '22px',
      color: '#fff4bf',
      stroke: '#000000',
      strokeThickness: 5,
      align: 'center',
      wordWrap: { width: 780 }
    }).setOrigin(0.5);

    this.add.text(480, 248, '우리는 특별한 사람이 되지 못했지만,\n서로에게는 봄이 되어 주었다.', {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '30px',
      fontStyle: 'bold',
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 7,
      align: 'center',
      lineSpacing: 10
    }).setOrigin(0.5);

    this.createMemoryCredits();

    const restartBg = this.add.rectangle(480, 472, 220, 52, 0xffd75a, 1)
      .setStrokeStyle(2, 0xffffff, 0.5)
      .setInteractive({ useHandCursor: true });

    this.add.text(480, 472, '처음으로', {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '22px',
      fontStyle: '900',
      color: '#263047'
    }).setOrigin(0.5);

    restartBg.on('pointerdown', () => {
      document.body.classList.remove('game-started');
      const overlay = document.getElementById('dom-start-overlay');
      if (overlay) overlay.classList.remove('hidden');
      this.registry.set('memories', []);
      this.registry.set('finalChoice', null);
      this.scene.start('TitleScene');
    });

    this.input.keyboard.once('keydown-SPACE', () => this.scene.start('TitleScene'));
    this.input.keyboard.once('keydown-ENTER', () => this.scene.start('TitleScene'));
  }

  createMemoryCredits() {
    const memories = this.registry.get('memories') || [];
    const names = memories
      .map(id => MEMORIES.find(memory => memory.id === id)?.name)
      .filter(Boolean);

    const text = names.length
      ? `함께 모은 기억: ${names.join(' · ')}`
      : '함께 모은 기억들이 바람처럼 흘러간다.';

    this.add.text(480, 394, text, {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '17px',
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 4,
      align: 'center',
      wordWrap: { width: 820 }
    }).setOrigin(0.5);
  }

  createSparkles() {
    for (let i = 0; i < 70; i++) {
      const sparkle = this.add.image(
        Phaser.Math.Between(30, 930),
        Phaser.Math.Between(40, 500),
        'sparkle'
      ).setAlpha(Phaser.Math.FloatBetween(0.25, 0.7))
       .setScale(Phaser.Math.FloatBetween(0.28, 0.95))
       .setDepth(10);

      this.tweens.add({
        targets: sparkle,
        y: sparkle.y - Phaser.Math.Between(20, 70),
        x: sparkle.x + Phaser.Math.Between(-18, 18),
        alpha: Phaser.Math.FloatBetween(0.08, 0.24),
        duration: Phaser.Math.Between(2000, 4200),
        yoyo: true,
        repeat: -1,
        delay: Phaser.Math.Between(0, 1800)
      });
    }
  }
}
