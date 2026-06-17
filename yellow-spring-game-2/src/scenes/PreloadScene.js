import { ASSET_PATHS } from '../config.js';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super('PreloadScene');
  }

  preload() {
    this.add.rectangle(480, 270, 960, 540, 0x07111f);
    const title = this.add.text(480, 235, '노란 봄의 끝에서', {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '34px',
      fontStyle: 'bold',
      color: '#ffffff'
    }).setOrigin(0.5);

    const loading = this.add.text(480, 285, '꽃잎을 모으는 중...', {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '18px',
      color: '#d9e7ff'
    }).setOrigin(0.5);

    const barBg = this.add.rectangle(480, 330, 360, 12, 0xffffff, 0.18);
    const bar = this.add.rectangle(300, 330, 0, 12, 0xffe07c).setOrigin(0, 0.5);

    this.load.on('progress', value => {
      bar.width = 360 * value;
    });

    this.load.on('complete', () => {
      loading.setText('준비 완료');
    });

    // Backgrounds
    this.load.image('bg_spring', `${ASSET_PATHS.backgrounds}01_spring_village.jpg`);
    this.load.image('bg_room', `${ASSET_PATHS.backgrounds}02_dream_room.jpg`);
    this.load.image('bg_cafe', `${ASSET_PATHS.backgrounds}03_rainy_cafe.jpg`);
    this.load.image('bg_company', `${ASSET_PATHS.backgrounds}04_company_life.jpg`);
    this.load.image('bg_night_office', `${ASSET_PATHS.backgrounds}05_night_office.jpg`);
    this.load.image('bg_meeting', `${ASSET_PATHS.backgrounds}06_meeting_hell.jpg`);
    this.load.image('bg_river', `${ASSET_PATHS.backgrounds}07_river_walk.jpg`);
    this.load.image('bg_street', `${ASSET_PATHS.backgrounds}08_daily_street.jpg`);
    this.load.image('bg_choice', `${ASSET_PATHS.backgrounds}09_choice_hill.jpg`);
    this.load.image('bg_final_ending', `${ASSET_PATHS.backgrounds}10_final_ending.jpg`);
    this.load.image('bg_ending_reference', `${ASSET_PATHS.backgrounds}ending_reference.jpg`);

    // Hero sprites
    this.load.spritesheet('hero_idle', `${ASSET_PATHS.hero}hero_idle.png`, { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('hero_walk', `${ASSET_PATHS.hero}hero_walk.png`, { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('hero_talk', `${ASSET_PATHS.hero}hero_talk.png`, { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('hero_smile', `${ASSET_PATHS.hero}hero_smile.png`, { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('hero_tired', `${ASSET_PATHS.hero}hero_tired.png`, { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('hero_thinking', `${ASSET_PATHS.hero}hero_thinking.png`, { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('hero_surprised', `${ASSET_PATHS.hero}hero_surprised.png`, { frameWidth: 128, frameHeight: 128 });

    // Girlfriend sprites
    this.load.spritesheet('girlfriend_idle', `${ASSET_PATHS.girlfriend}girlfriend_idle.png`, { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('girlfriend_walk', `${ASSET_PATHS.girlfriend}girlfriend_walk.png`, { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('girlfriend_talk', `${ASSET_PATHS.girlfriend}girlfriend_talk.png`, { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('girlfriend_smile', `${ASSET_PATHS.girlfriend}girlfriend_smile.png`, { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('girlfriend_shy', `${ASSET_PATHS.girlfriend}girlfriend_shy.png`, { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('girlfriend_worried', `${ASSET_PATHS.girlfriend}girlfriend_worried.png`, { frameWidth: 128, frameHeight: 128 });

    // NPC sprites
    this.load.spritesheet('future_idle', `${ASSET_PATHS.npc}future_idle.png`, { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('future_talk', `${ASSET_PATHS.npc}future_talk.png`, { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('cat_idle', `${ASSET_PATHS.npc}cat_idle.png`, { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('slime_idle', `${ASSET_PATHS.npc}slime_idle.png`, { frameWidth: 128, frameHeight: 128 });

    // UI/effects
    this.load.image('memory_icon', `${ASSET_PATHS.ui}memory_icon.png`);
    this.load.image('sparkle', `${ASSET_PATHS.effects}sparkle.png`);
  }

  create() {
    this.createAnimations();
    this.scene.start('TitleScene');
  }

  createAnimations() {
    const make = (key, frames, rate = 6, repeat = -1) => {
      if (this.anims.exists(key)) return;
      this.anims.create({
        key,
        frames: this.anims.generateFrameNumbers(key, { start: 0, end: frames - 1 }),
        frameRate: rate,
        repeat
      });
    };

    make('hero_idle', 4, 4);
    make('hero_walk', 6, 8);
    make('hero_talk', 4, 6);
    make('hero_smile', 2, 2);
    make('hero_tired', 2, 2);
    make('hero_thinking', 2, 2);
    make('hero_surprised', 2, 2);

    make('girlfriend_idle', 4, 4);
    make('girlfriend_walk', 6, 8);
    make('girlfriend_talk', 4, 6);
    make('girlfriend_smile', 2, 2);
    make('girlfriend_shy', 2, 2);
    make('girlfriend_worried', 2, 2);

    make('future_idle', 4, 4);
    make('future_talk', 4, 5);
    make('cat_idle', 4, 4);
    make('slime_idle', 4, 5);
  }
}
