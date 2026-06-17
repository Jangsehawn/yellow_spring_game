import { SCENE_DATA } from '../data/scenes.js';
import { MEMORIES } from '../data/memories.js';
import { DialogueSystem } from '../systems/DialogueSystem.js';
import { ChoiceSystem } from '../systems/ChoiceSystem.js';
import { MemorySystem } from '../systems/MemorySystem.js';
import { MobileControlSystem } from '../systems/MobileControlSystem.js';
import { SceneTransitionSystem } from '../systems/SceneTransitionSystem.js';

export class StoryScene extends Phaser.Scene {
  constructor() {
    super('StoryScene');
  }

  init(data) {
    this.sceneIndex = data?.sceneIndex ?? 0;
    this.sceneData = SCENE_DATA[this.sceneIndex];
    this.isBusy = false;
    this.interactionDistance = 112;
  }

  create() {
    document.body.classList.add('game-started');
    this.dialogue = new DialogueSystem(this);
    this.choice = new ChoiceSystem(this);
    this.memory = new MemorySystem(this);
    this.controls = new MobileControlSystem(this);
    this.transition = new SceneTransitionSystem(this);

    this.createBackground();
    this.createWorldActors();
    this.createHud();
    this.createAmbientEffects();

    this.events.on('mobile-action', () => this.handleAction());
    this.input.keyboard.on('keydown-SPACE', () => this.handleAction());
    this.input.keyboard.on('keydown-ENTER', () => this.handleAction());

    this.transition.fadeIn();

    this.showChapterToast();
  }

  createBackground() {
    this.add.image(480, 270, this.sceneData.background).setDisplaySize(960, 540);

    // subtle vignette
    const vignette = this.add.graphics();
    vignette.fillGradientStyle(0x000000, 0x000000, 0x000000, 0x000000, 0.14, 0.03, 0.18, 0.25);
    vignette.fillRect(0, 0, 960, 540);

    // extra foreground flower layer for the final map
    if (this.sceneData.id === 'ending_field') {
      this.createFlowerForeground();
    }
  }

  createWorldActors() {
    const groundY = this.sceneData.groundY || 430;

    this.player = this.add.sprite(this.sceneData.playerStartX || 140, groundY, 'hero_idle')
      .setOrigin(0.5, 1)
      .setScale(1.35)
      .setDepth(100);

    this.player.play('hero_idle');

    const npc = this.sceneData.npc;
    if (npc) {
      if (npc.type === 'object') {
        this.npcSprite = this.add.image(npc.x, npc.y, npc.key)
          .setScale(0.42)
          .setDepth(90);
        this.tweens.add({
          targets: this.npcSprite,
          y: npc.y - 8,
          yoyo: true,
          repeat: -1,
          duration: 1100,
          ease: 'Sine.easeInOut'
        });
      } else {
        this.npcSprite = this.add.sprite(npc.x, npc.y, npc.key)
          .setOrigin(0.5, 1)
          .setScale(npc.type === 'slime' || npc.type === 'cat' ? 1.05 : 1.35)
          .setDepth(95);
        this.npcSprite.play(npc.key);
      }
    }
  }

  createHud() {
    this.titlePanel = this.add.container(0, 0).setDepth(600);
    const titleBg = this.add.graphics();
    titleBg.fillStyle(0x07111f, 0.52);
    titleBg.fillRoundedRect(18, 18, 360, 58, 16);
    titleBg.lineStyle(2, 0xffffff, 0.18);
    titleBg.strokeRoundedRect(18, 18, 360, 58, 16);
    this.titlePanel.add(titleBg);

    this.titlePanel.add(this.add.text(38, 39, this.sceneData.title, {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '23px',
      fontStyle: '900',
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 3
    }).setOrigin(0, 0.5));

    this.memoryHud = this.add.container(0, 0).setDepth(600);
    const memoryBg = this.add.graphics();
    memoryBg.fillStyle(0xffffff, 0.74);
    memoryBg.fillRoundedRect(720, 22, 216, 42, 15);
    memoryBg.lineStyle(2, 0xffffff, 0.35);
    memoryBg.strokeRoundedRect(720, 22, 216, 42, 15);
    this.memoryHud.add(memoryBg);
    this.memoryHud.add(this.add.image(744, 43, 'memory_icon').setDisplaySize(26, 26));

    this.memoryText = this.add.text(766, 43, '', {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '18px',
      fontStyle: '900',
      color: '#263047'
    }).setOrigin(0, 0.5);
    this.memoryHud.add(this.memoryText);
    this.updateMemoryText();

    this.interactionHint = this.add.container(0, 0).setDepth(650).setVisible(false);
    const hintBg = this.add.graphics();
    hintBg.fillStyle(0xffffff, 0.88);
    hintBg.fillRoundedRect(-72, -22, 144, 38, 14);
    hintBg.lineStyle(2, 0xffe07c, 0.55);
    hintBg.strokeRoundedRect(-72, -22, 144, 38, 14);
    this.interactionHint.add(hintBg);
    this.interactionHint.add(this.add.text(0, -3, '대화하기', {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '18px',
      fontStyle: '900',
      color: '#263047'
    }).setOrigin(0.5));
  }

  createAmbientEffects() {
    const isWarm = ['spring', 'street', 'ending_field'].includes(this.sceneData.id);
    const isRain = this.sceneData.id === 'cafe';
    const isNight = ['night_office', 'river'].includes(this.sceneData.id);

    if (isRain) {
      for (let i = 0; i < 120; i++) {
        const rain = this.add.rectangle(
          Phaser.Math.Between(0, 960),
          Phaser.Math.Between(0, 540),
          1,
          Phaser.Math.Between(8, 18),
          0xcfeaff,
          0.28
        ).setDepth(15);

        this.tweens.add({
          targets: rain,
          y: rain.y + 620,
          x: rain.x - 80,
          duration: Phaser.Math.Between(800, 1450),
          repeat: -1,
          delay: Phaser.Math.Between(0, 900),
          onRepeat: () => {
            rain.y = -20;
            rain.x = Phaser.Math.Between(0, 960);
          }
        });
      }
    }

    const sparkleCount = isNight ? 26 : isWarm ? 42 : 22;
    for (let i = 0; i < sparkleCount; i++) {
      const sparkle = this.add.image(
        Phaser.Math.Between(40, 920),
        Phaser.Math.Between(55, 390),
        'sparkle'
      ).setAlpha(isNight ? 0.42 : 0.58)
       .setScale(Phaser.Math.FloatBetween(0.25, 0.68))
       .setDepth(30);

      this.tweens.add({
        targets: sparkle,
        y: sparkle.y - Phaser.Math.Between(10, 28),
        alpha: Phaser.Math.FloatBetween(0.10, 0.25),
        duration: Phaser.Math.Between(1400, 2600),
        yoyo: true,
        repeat: -1,
        delay: Phaser.Math.Between(0, 1200)
      });
    }
  }

  createFlowerForeground() {
    const graphics = this.add.graphics().setDepth(180);
    const colors = [0xffdf4a, 0xffec6f, 0xf8cc33, 0xfff2a8];
    for (let i = 0; i < 96; i++) {
      const x = (i * 47) % 980;
      const y = 452 + ((i * 31) % 74);
      graphics.fillStyle(0x327a3d, 0.85);
      graphics.fillRect(x, y, 3, 46);
      graphics.fillStyle(colors[i % colors.length], 0.95);
      graphics.fillRect(x - 6, y - 6, 6, 6);
      graphics.fillRect(x + 2, y - 6, 6, 6);
      graphics.fillRect(x - 2, y - 11, 6, 6);
      graphics.fillRect(x - 2, y - 1, 6, 6);
      graphics.fillStyle(0xb57816, 0.9);
      graphics.fillRect(x, y - 5, 3, 3);
    }
  }

  showChapterToast() {
    const toast = this.add.container(480, 108).setDepth(1200).setAlpha(0);
    const bg = this.add.graphics();
    bg.fillStyle(0x07111f, 0.74);
    bg.fillRoundedRect(-225, -30, 450, 60, 18);
    bg.lineStyle(2, 0xffffff, 0.2);
    bg.strokeRoundedRect(-225, -30, 450, 60, 18);
    toast.add(bg);
    toast.add(this.add.text(0, 0, this.sceneData.title, {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '24px',
      fontStyle: '900',
      color: '#ffffff'
    }).setOrigin(0.5));

    this.tweens.add({
      targets: toast,
      alpha: 1,
      y: 92,
      duration: 360,
      ease: 'Cubic.easeOut',
      onComplete: () => {
        this.time.delayedCall(800, () => {
          this.tweens.add({
            targets: toast,
            alpha: 0,
            y: 72,
            duration: 360,
            onComplete: () => toast.destroy(true)
          });
        });
      }
    });
  }

  updateMemoryText() {
    if (this.memoryText) {
      this.memoryText.setText(`기억 조각 ${this.memory.count()} / ${MEMORIES.length}`);
    }
  }

  update() {
    if (!this.player || this.isBusy || this.dialogue.isOpen || this.choice.isOpen) {
      this.player?.setVelocity?.(0);
      return;
    }

    const dir = this.controls.direction();
    const speed = 3.8;

    if (dir !== 0) {
      this.player.x += dir * speed;
      this.player.setFlipX(dir < 0);
      if (this.player.anims.currentAnim?.key !== 'hero_walk') {
        this.player.play('hero_walk', true);
      }
    } else if (this.player.anims.currentAnim?.key !== 'hero_idle') {
      this.player.play('hero_idle', true);
    }

    this.player.x = Phaser.Math.Clamp(this.player.x, 64, 896);
    this.updateInteractionHint();
  }

  updateInteractionHint() {
    if (!this.npcSprite) return;
    const dist = Math.abs(this.player.x - this.sceneData.npc.x);
    const near = dist <= this.interactionDistance;
    this.interactionHint.setVisible(near);
    if (near) {
      this.interactionHint.setPosition(this.sceneData.npc.x, this.sceneData.npc.y - 140);
    }
  }

  handleAction() {
    if (this.isBusy) return;

    if (this.dialogue.isOpen) {
      this.dialogue.next();
      return;
    }

    if (this.choice.isOpen) return;

    const dist = Math.abs(this.player.x - this.sceneData.npc.x);
    if (dist <= this.interactionDistance) {
      this.startSceneDialogue(this.sceneData.dialogue);
    }
  }

  startSceneDialogue(lines, onCompleteOverride = null) {
    this.isBusy = true;
    this.player.play('hero_talk', true);
    if (this.npcSprite?.anims && this.sceneData.npc.type !== 'object') {
      const npcKey = this.sceneData.npc.type === 'future' ? 'future_talk' : this.sceneData.npc.key;
      if (this.anims.exists(npcKey)) this.npcSprite.play(npcKey, true);
    }

    this.dialogue.start(lines, () => {
      this.isBusy = false;
      this.player.play('hero_idle', true);
      if (this.npcSprite?.anims && this.sceneData.npc.type !== 'object') {
        this.npcSprite.play(this.sceneData.npc.key, true);
      }

      if (onCompleteOverride) {
        onCompleteOverride();
        return;
      }

      if (this.sceneData.choice) {
        this.showChoice();
      } else {
        this.completeScene();
      }
    });
  }

  showChoice() {
    this.isBusy = true;
    this.choice.show(this.sceneData.choice, selected => {
      this.registry.set('finalChoice', selected.flag);
      const lines = this.sceneData.afterChoiceDialogue?.[selected.flag] || [];
      this.isBusy = false;
      this.startSceneDialogue(lines, () => this.completeScene());
    });
  }

  completeScene() {
    const added = this.memory.add(this.sceneData.memory);
    this.updateMemoryText();

    const wait = added ? 1850 : 250;

    this.time.delayedCall(wait, () => {
      if (this.sceneIndex >= SCENE_DATA.length - 1) {
        this.transition.fadeTo(() => this.scene.start('EndingScene'));
      } else {
        this.transition.fadeTo(() => this.scene.start('StoryScene', { sceneIndex: this.sceneIndex + 1 }));
      }
    });
  }
}
