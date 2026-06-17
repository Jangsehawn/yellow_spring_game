export class MobileControlSystem {
  constructor(scene) {
    this.scene = scene;
    this.left = false;
    this.right = false;
    this.actionPressed = false;

    this.keys = scene.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.LEFT,
      right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
      action: Phaser.Input.Keyboard.KeyCodes.SPACE,
      enter: Phaser.Input.Keyboard.KeyCodes.ENTER
    });

    this.bindButton('btn-left', value => { this.left = value; });
    this.bindButton('btn-right', value => { this.right = value; });

    const action = document.getElementById('btn-action');
    if (action) {
      const press = (event) => {
        event.preventDefault();
        this.scene.events.emit('mobile-action');
      };
      action.addEventListener('touchstart', press, { passive: false });
      action.addEventListener('click', press);
    }
  }

  bindButton(id, setter) {
    const el = document.getElementById(id);
    if (!el) return;

    const on = event => {
      event.preventDefault();
      setter(true);
    };
    const off = event => {
      event.preventDefault();
      setter(false);
    };

    el.addEventListener('touchstart', on, { passive: false });
    el.addEventListener('touchend', off, { passive: false });
    el.addEventListener('touchcancel', off, { passive: false });
    el.addEventListener('mousedown', on);
    el.addEventListener('mouseup', off);
    el.addEventListener('mouseleave', off);
  }

  direction() {
    let dir = 0;
    if (this.left || this.keys.left.isDown) dir -= 1;
    if (this.right || this.keys.right.isDown) dir += 1;
    return dir;
  }

  consumeAction() {
    return Phaser.Input.Keyboard.JustDown(this.keys.action) || Phaser.Input.Keyboard.JustDown(this.keys.enter);
  }
}
