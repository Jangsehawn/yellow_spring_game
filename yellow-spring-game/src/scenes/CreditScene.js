export class CreditScene extends Phaser.Scene {
  constructor() {
    super('CreditScene');
  }

  create() {
    this.add.rectangle(480, 270, 960, 540, 0x07111f);
    this.add.text(480, 270, '고마워.\n우리의 봄은 계속된다.', {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '32px',
      color: '#ffffff',
      align: 'center',
      lineSpacing: 12
    }).setOrigin(0.5);
  }
}
