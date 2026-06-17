import { COLORS, GAME_WIDTH, GAME_HEIGHT } from '../config.js';

export class DialogueSystem {
  constructor(scene) {
    this.scene = scene;
    this.container = null;
    this.currentLines = [];
    this.index = 0;
    this.isOpen = false;
    this.isTyping = false;
    this.onComplete = null;
    this.fullText = '';
    this.currentText = '';
    this.typeEvent = null;
  }

  start(lines, onComplete) {
    this.currentLines = lines || [];
    this.index = 0;
    this.onComplete = onComplete;
    this.isOpen = true;
    this.showLine();
  }

  showLine() {
    this.destroy();
    const line = this.currentLines[this.index];
    if (!line) {
      this.close();
      return;
    }

    this.container = this.scene.add.container(0, 0).setDepth(2000);

    const bg = this.scene.add.graphics();
    bg.fillStyle(COLORS.dialogueBg, 0.90);
    bg.fillRoundedRect(42, 386, 876, 126, 20);
    bg.lineStyle(2, COLORS.dialogueStroke, 0.20);
    bg.strokeRoundedRect(48, 392, 864, 114, 16);
    this.container.add(bg);

    const speaker = this.scene.add.text(74, 414, line.speaker || '시스템', {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '23px',
      fontStyle: 'bold',
      color: COLORS.speaker
    });
    this.container.add(speaker);

    this.textObject = this.scene.add.text(74, 454, '', {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '23px',
      color: COLORS.text,
      lineSpacing: 8,
      wordWrap: { width: 735, useAdvancedWrap: true }
    });
    this.container.add(this.textObject);

    const nextHint = this.scene.add.text(812, 488, '▶', {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '22px',
      color: '#ffffff'
    }).setAlpha(0.72);
    this.scene.tweens.add({
      targets: nextHint,
      alpha: 0.25,
      yoyo: true,
      repeat: -1,
      duration: 520
    });
    this.container.add(nextHint);

    this.playActorEmotion(line);
    this.typeText(line.text || '');
  }

  playActorEmotion(line) {
    if (!line.actor || !line.emotion) return;
    const key = `${line.actor}_${line.emotion}`;
    const actorSprite = line.actor === 'hero' ? this.scene.player : this.scene.npcSprite;
    if (!actorSprite || !this.scene.anims.exists(key)) return;
    actorSprite.play(key, true);
  }

  typeText(text) {
    this.isTyping = true;
    this.fullText = text;
    this.currentText = '';
    let i = 0;

    this.typeEvent = this.scene.time.addEvent({
      delay: 24,
      loop: true,
      callback: () => {
        if (i >= this.fullText.length) {
          this.finishTyping();
          return;
        }
        this.currentText += this.fullText[i];
        this.textObject.setText(this.currentText);
        i++;
      }
    });
  }

  finishTyping() {
    if (this.typeEvent) {
      this.typeEvent.remove(false);
      this.typeEvent = null;
    }
    this.isTyping = false;
    this.textObject.setText(this.fullText);
  }

  next() {
    if (!this.isOpen) return false;

    if (this.isTyping) {
      this.finishTyping();
      return true;
    }

    this.index++;
    if (this.index >= this.currentLines.length) {
      this.close();
      return true;
    }

    this.showLine();
    return true;
  }

  close() {
    this.isOpen = false;
    this.destroy();
    if (typeof this.onComplete === 'function') {
      const done = this.onComplete;
      this.onComplete = null;
      done();
    }
  }

  destroy() {
    if (this.typeEvent) {
      this.typeEvent.remove(false);
      this.typeEvent = null;
    }
    if (this.container) {
      this.container.destroy(true);
      this.container = null;
    }
  }
}
