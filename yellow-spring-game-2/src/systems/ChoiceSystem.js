export class ChoiceSystem {
  constructor(scene) {
    this.scene = scene;
    this.container = null;
    this.isOpen = false;
  }

  show(choiceData, onSelect) {
    this.destroy();
    this.isOpen = true;

    this.container = this.scene.add.container(0, 0).setDepth(2500);

    const dim = this.scene.add.rectangle(480, 270, 960, 540, 0x000000, 0.38);
    this.container.add(dim);

    const bg = this.scene.add.graphics();
    bg.fillStyle(0x08101f, 0.94);
    bg.fillRoundedRect(210, 150, 540, 250, 22);
    bg.lineStyle(2, 0xffffff, 0.24);
    bg.strokeRoundedRect(216, 156, 528, 238, 18);
    this.container.add(bg);

    const question = this.scene.add.text(480, 192, choiceData.question || '선택하세요', {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '27px',
      fontStyle: 'bold',
      color: '#ffffff',
      align: 'center'
    }).setOrigin(0.5);
    this.container.add(question);

    choiceData.choices.forEach((choice, index) => {
      const y = 252 + index * 64;
      const rect = this.scene.add.rectangle(480, y, 430, 48, 0xffffff, 0.12)
        .setStrokeStyle(2, 0xffe07c, 0.38)
        .setInteractive({ useHandCursor: true });

      const label = this.scene.add.text(480, y, choice.text, {
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
        fontSize: '20px',
        fontStyle: 'bold',
        color: '#ffffff'
      }).setOrigin(0.5);

      rect.on('pointerover', () => rect.setFillStyle(0xffe07c, 0.28));
      rect.on('pointerout', () => rect.setFillStyle(0xffffff, 0.12));
      rect.on('pointerdown', () => {
        this.destroy();
        this.isOpen = false;
        onSelect(choice);
      });

      this.container.add(rect);
      this.container.add(label);
    });
  }

  destroy() {
    if (this.container) {
      this.container.destroy(true);
      this.container = null;
    }
    this.isOpen = false;
  }
}
