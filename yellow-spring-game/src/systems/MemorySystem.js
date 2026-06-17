import { MEMORIES } from '../data/memories.js';

export class MemorySystem {
  constructor(scene) {
    this.scene = scene;
    this.memoryMap = new Map(MEMORIES.map(memory => [memory.id, memory]));
    const existing = this.scene.registry.get('memories');
    if (!existing) {
      this.scene.registry.set('memories', []);
    }
  }

  getAll() {
    return this.scene.registry.get('memories') || [];
  }

  count() {
    return this.getAll().length;
  }

  has(id) {
    return this.getAll().includes(id);
  }

  add(id) {
    if (!id || this.has(id)) return false;
    const memories = [...this.getAll(), id];
    this.scene.registry.set('memories', memories);
    this.showCard(id);
    return true;
  }

  getInfo(id) {
    return this.memoryMap.get(id);
  }

  showCard(id) {
    const memory = this.getInfo(id);
    if (!memory) return;

    const container = this.scene.add.container(480, 238).setDepth(3000);
    container.setAlpha(0);

    const bg = this.scene.add.graphics();
    bg.fillStyle(0x08101f, 0.92);
    bg.fillRoundedRect(-210, -58, 420, 116, 18);
    bg.lineStyle(2, 0xffe07c, 0.45);
    bg.strokeRoundedRect(-206, -54, 412, 108, 16);
    container.add(bg);

    const icon = this.scene.add.image(-160, 0, 'memory_icon').setDisplaySize(56, 56);
    container.add(icon);

    const title = this.scene.add.text(-112, -35, '기억 조각 획득', {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '17px',
      fontStyle: 'bold',
      color: '#ffe07c'
    });
    container.add(title);

    const name = this.scene.add.text(-112, -8, memory.name, {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '22px',
      fontStyle: 'bold',
      color: '#ffffff'
    });
    container.add(name);

    const desc = this.scene.add.text(-112, 23, memory.description, {
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      fontSize: '14px',
      color: '#d9e7ff',
      wordWrap: { width: 290 }
    });
    container.add(desc);

    this.scene.tweens.add({
      targets: container,
      alpha: 1,
      y: 220,
      duration: 330,
      ease: 'Cubic.easeOut',
      onComplete: () => {
        this.scene.time.delayedCall(1400, () => {
          this.scene.tweens.add({
            targets: container,
            alpha: 0,
            y: 202,
            duration: 300,
            ease: 'Cubic.easeIn',
            onComplete: () => container.destroy(true)
          });
        });
      }
    });
  }
}
