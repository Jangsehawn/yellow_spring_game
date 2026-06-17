export class SceneTransitionSystem {
  constructor(scene) {
    this.scene = scene;
  }

  fadeTo(callback, color = 0x000000) {
    const rect = this.scene.add.rectangle(480, 270, 960, 540, color, 0)
      .setDepth(5000);

    this.scene.tweens.add({
      targets: rect,
      alpha: 1,
      duration: 420,
      ease: 'Sine.easeInOut',
      onComplete: () => {
        callback();
      }
    });
  }

  fadeIn(color = 0x000000) {
    const rect = this.scene.add.rectangle(480, 270, 960, 540, color, 1)
      .setDepth(5000);

    this.scene.tweens.add({
      targets: rect,
      alpha: 0,
      duration: 520,
      ease: 'Sine.easeInOut',
      onComplete: () => rect.destroy()
    });
  }
}
