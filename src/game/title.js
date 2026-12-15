import { drawText, drawWindow } from '../engine/gfx.js';
import { ListMenu } from '../engine/menu.js';

export class TitleScene {
  constructor(engine, { onNew, onContinue, hasSave }) {
    this.engine = engine;
    this.onNew = onNew;
    this.onContinue = onContinue;
    this.hasSave = hasSave;
    this.time = 0;
    this.items = [];
    this.menu = null;
    this.buildMenu();
  }

  buildMenu() {
    this.items = [{ id: 'new', label: 'New Game' }];
    if (this.hasSave()) this.items.push({ id: 'continue', label: 'Continue' });
    this.menu = new ListMenu(
      this.items.map((item) => item.label),
      { visible: 4 }
    );
  }

  enter() {
    this.time = 0;
    this.buildMenu();
  }

  update(dt) {
    this.time += dt;
    const pick = this.menu.update(this.engine.input);
    if (pick < 0) return;
    const id = this.items[pick].id;
    if (id === 'new') this.onNew();
    else if (id === 'continue') this.onContinue();
  }

  draw(ctx) {
    const { width: W, height: H } = this.engine;

    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#141a36');
    sky.addColorStop(0.52, '#3b2c58');
    sky.addColorStop(0.8, '#a25b5a');
    sky.addColorStop(1, '#e0a066');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Stars
    for (let i = 0; i < 26; i++) {
      const x = (i * 97 + 31) % W;
      const y = (i * 53 + 17) % 150;
      const twinkle = 0.35 + 0.45 * Math.abs(Math.sin(this.time * (0.6 + (i % 5) * 0.2) + i));
      ctx.fillStyle = `rgba(255, 244, 214, ${twinkle.toFixed(3)})`;
      ctx.fillRect(x, y, 2, 2);
    }

    // Sun
    ctx.fillStyle = 'rgba(255, 214, 150, 0.25)';
    ctx.beginPath();
    ctx.arc(372, 196, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f6c177';
    ctx.beginPath();
    ctx.arc(372, 196, 40, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffe0a8';
    ctx.beginPath();
    ctx.arc(364, 188, 22, 0, Math.PI * 2);
    ctx.fill();

    // Clouds
    for (const [cx, cy, s] of [
      [86, 74, 1],
      [250, 120, 0.8],
      [410, 96, 0.9],
    ]) {
      ctx.fillStyle = 'rgba(255, 214, 190, 0.16)';
      ctx.beginPath();
      ctx.ellipse(cx, cy, 46 * s, 12 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + 26 * s, cy - 8 * s, 30 * s, 10 * s, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Hills
    ctx.fillStyle = '#2a2148';
    ctx.beginPath();
    ctx.moveTo(0, 250);
    ctx.quadraticCurveTo(110, 170, 230, 240);
    ctx.quadraticCurveTo(340, 180, 480, 244);
    ctx.lineTo(480, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#1c1a36';
    ctx.beginPath();
    ctx.moveTo(0, 280);
    ctx.quadraticCurveTo(140, 226, 280, 276);
    ctx.quadraticCurveTo(390, 236, 480, 274);
    ctx.lineTo(480, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    // Title
    drawText(ctx, 'SOLARA', W / 2 + 2, 72, {
      size: 54,
      align: 'center',
      color: 'rgba(0, 0, 0, 0.5)',
      weight: 'bold',
      font: 'Georgia, "Times New Roman", serif',
      shadow: false,
    });
    drawText(ctx, 'SOLARA', W / 2, 70, {
      size: 54,
      align: 'center',
      color: '#ffe2a0',
      weight: 'bold',
      font: 'Georgia, "Times New Roman", serif',
    });
    drawText(ctx, 'JRPG Engine  ·  Golden Sun style', W / 2, 132, {
      size: 14,
      align: 'center',
      color: '#f4dcc0',
    });

    // Menu window
    const menuHeight = 22 + this.items.length * 24;
    const menuWidth = 168;
    const menuX = (W - menuWidth) / 2;
    drawWindow(ctx, menuX, 168, menuWidth, menuHeight);
    this.menu.draw(ctx, menuX + 44, 180, { lineHeight: 24, size: 16 });

    drawText(ctx, 'Arrows / WASD: move   ·   Z / Enter: confirm   ·   X / Esc: cancel', W / 2, H - 26, {
      size: 11,
      align: 'center',
      color: '#ffe9c4',
    });
  }
}
