// Keyboard + touch input with edge-triggered actions and a direction stack.
const KEYMAP = {
  ArrowUp: 'up',
  KeyW: 'up',
  ArrowDown: 'down',
  KeyS: 'down',
  ArrowLeft: 'left',
  KeyA: 'left',
  ArrowRight: 'right',
  KeyD: 'right',
  Enter: 'confirm',
  KeyZ: 'confirm',
  Space: 'confirm',
  KeyE: 'confirm',
  Escape: 'cancel',
  KeyX: 'cancel',
  Backspace: 'cancel',
};

const DIRECTIONS = new Set(['up', 'down', 'left', 'right']);
const BLOCK_DEFAULT = new Set(['up', 'down', 'left', 'right', 'confirm']);

export class Input {
  constructor(target = window) {
    this.down = new Set();
    this.pressedSet = new Set();
    this.dirStack = [];

    target.addEventListener('keydown', (event) => {
      const action = KEYMAP[event.code];
      if (!action) return;
      if (BLOCK_DEFAULT.has(action)) event.preventDefault();
      if (event.repeat) return;
      this._press(action);
    });

    target.addEventListener('keyup', (event) => {
      const action = KEYMAP[event.code];
      if (action) this._release(action);
    });

    window.addEventListener('blur', () => {
      this.down.clear();
      this.dirStack.length = 0;
    });
  }

  bindTouch(root) {
    if (!root) return;
    root.querySelectorAll('[data-action]').forEach((el) => {
      const action = el.dataset.action;
      const press = (event) => {
        event.preventDefault();
        if (el.setPointerCapture && event.pointerId !== undefined) {
          try {
            el.setPointerCapture(event.pointerId);
          } catch {
            /* ignore */
          }
        }
        el.classList.add('active');
        this._press(action);
      };
      const release = (event) => {
        event.preventDefault();
        el.classList.remove('active');
        this._release(action);
      };
      el.addEventListener('pointerdown', press);
      el.addEventListener('pointerup', release);
      el.addEventListener('pointercancel', release);
      el.addEventListener('lostpointercapture', release);
      el.addEventListener('contextmenu', (event) => event.preventDefault());
    });
  }

  _press(action) {
    this.pressedSet.add(action);
    if (!this.down.has(action)) {
      this.down.add(action);
      if (DIRECTIONS.has(action)) this.dirStack.push(action);
    }
  }

  _release(action) {
    this.down.delete(action);
    this.dirStack = this.dirStack.filter((dir) => dir !== action);
  }

  pressed(action) {
    return this.pressedSet.has(action);
  }

  held(action) {
    return this.down.has(action);
  }

  heldDirection() {
    for (let i = this.dirStack.length - 1; i >= 0; i--) {
      if (this.down.has(this.dirStack[i])) return this.dirStack[i];
    }
    return null;
  }

  endFrame() {
    this.pressedSet.clear();
  }
}
