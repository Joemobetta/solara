// Overworld scene: tile map, grid movement, NPC dialogue, healing trigger, encounters and boss battle.
import { Battle } from '../engine/battle.js';
import { Dialogue } from '../engine/dialogue.js';
import { clamp, drawText } from '../engine/gfx.js';
import { saveGame } from '../engine/save.js';
import { TileMap } from '../engine/tilemap.js';
import { BOSS_GROUPS, ENCOUNTER_GROUPS, ENEMIES, MAPS, PARTY, SUMMONS } from './data.js';
import { SPRITES } from './sprites.js';
import { TILES } from './tiles.js';

const TS = 32;
const STEP_TIME = 0.15;
const DIRS = {
  up: [0, -1],
  down: [0, 1],
  left: [-1, 0],
  right: [1, 0],
};

function pickWeighted(groups) {
  const total = groups.reduce((sum, group) => sum + group.weight, 0);
  let roll = Math.random() * total;
  for (const group of groups) {
    roll -= group.weight;
    if (roll <= 0) return group;
  }
  return groups[0];
}

export class WorldScene {
  constructor(engine) {
    this.engine = engine;
    this.state = engine.state;
    this.mapDef = MAPS[this.state.pos.map] || MAPS.hearthvale;
    this.map = new TileMap({
      name: this.mapDef.name,
      width: this.mapDef.width,
      height: this.mapDef.height,
      ground: this.mapDef.ground,
      tileset: TILES,
      tileSize: TS,
      npcs: this.mapDef.npcs,
      triggers: this.mapDef.triggers,
    });
    this.dialogue = new Dialogue();
    this.encounterGuard = 0;
    this.time = 0;
    this.pendingNpc = null;
    const pos = this.state.pos;
    this.player = {
      x: pos.x,
      y: pos.y,
      px: pos.x * TS,
      py: pos.y * TS,
      fromX: pos.x,
      fromY: pos.y,
      toX: pos.x,
      toY: pos.y,
      facing: pos.facing || 'down',
      moving: false,
      t: 0,
    };
  }

  enter() {
    const pos = this.state.pos;
    const p = this.player;
    p.x = pos.x;
    p.y = pos.y;
    p.fromX = pos.x;
    p.fromY = pos.y;
    p.toX = pos.x;
    p.toY = pos.y;
    p.px = pos.x * TS;
    p.py = pos.y * TS;
    p.facing = pos.facing || p.facing;
    p.moving = false;
    p.t = 0;
    this.dialogue.active = false;
  }

  exit() {}

  // ---------- Update ----------

  update(dt) {
    this.time += dt;
    const input = this.engine.input;

    if (this.dialogue.active) {
      this.dialogue.update(dt, input);
      return;
    }

    const p = this.player;
    if (p.moving) {
      p.t += dt / STEP_TIME;
      if (p.t >= 1) {
        p.moving = false;
        p.t = 0;
        p.x = p.toX;
        p.y = p.toY;
        p.px = p.x * TS;
        p.py = p.y * TS;
        this.onStepComplete();
      } else {
        p.px = (p.fromX + (p.toX - p.fromX) * p.t) * TS;
        p.py = (p.fromY + (p.toY - p.fromY) * p.t) * TS;
      }
      return;
    }

    const dir = input.heldDirection();
    if (dir) {
      p.facing = dir;
      const [dx, dy] = DIRS[dir];
      const nx = p.x + dx;
      const ny = p.y + dy;
      if (!this.map.blocked(nx, ny)) {
        p.fromX = p.x;
        p.fromY = p.y;
        p.toX = nx;
        p.toY = ny;
        p.moving = true;
        p.t = 0;
      }
      return;
    }

    if (input.pressed('confirm')) this.interact();
  }

  onStepComplete() {
    const p = this.player;
    this.state.pos = { map: this.mapDef.id, x: p.x, y: p.y, facing: p.facing };

    const trigger = this.map.triggers.find((item) => item.x === p.x && item.y === p.y);
    if (trigger && trigger.type === 'heal') {
      this.healParty();
      saveGame(this.state);
      this.dialogue.open({
        speaker: 'Healing Circle',
        lines: ['Soft light flows through the party.', 'HP and PP are fully restored. Your journey is saved.'],
      });
      return;
    }

    const tileDef = this.map.tileDef(p.x, p.y);
    const guarded = this.encounterGuard > 0;
    if (guarded) this.encounterGuard -= 1;
    if (tileDef && tileDef.encounter && !guarded && Math.random() < tileDef.encounter) {
      this.startBattle(pickWeighted(ENCOUNTER_GROUPS));
    }
  }

  interact() {
    const p = this.player;
    const [dx, dy] = DIRS[p.facing];
    const npc = this.map.entityAt(p.x + dx, p.y + dy);
    if (!npc) return;

    const lines = typeof npc.pages === 'function' ? npc.pages(this.state) : npc.pages;
    const battle = npc.battle && !this.state.flags[npc.battle.flag] ? npc.battle : null;
    this.pendingNpc = npc;
    this.dialogue.open({
      speaker: npc.name,
      lines: Array.isArray(lines) ? lines.slice() : [String(lines)],
      onDone: () => {
        const pending = this.pendingNpc;
        this.pendingNpc = null;
        if (battle && pending === npc) {
          const group = BOSS_GROUPS[battle.group];
          if (group) this.startBattle(group, battle.flag);
        }
      },
    });
  }

  // ---------- Party + battles ----------

  healParty() {
    for (const saved of this.state.party) {
      const template = PARTY.find((member) => member.id === saved.id);
      if (!template) continue;
      saved.hp = template.hp;
      saved.pp = template.pp;
    }
  }

  buildBattleParty() {
    return PARTY.map((template) => {
      const saved = this.state.party.find((member) => member.id === template.id) || { hp: template.hp, pp: template.pp };
      return {
        ...template,
        curHp: saved.hp,
        curPp: saved.pp,
        portrait: SPRITES.characters[template.id]?.down || null,
      };
    });
  }

  startBattle(group, flag = null) {
    this.encounterGuard = 1;
    const enemies = group.enemies.map((id) => {
      const template = ENEMIES[id];
      return { ...template, sprite: SPRITES.enemies[template.spriteKey] || null };
    });
    this.engine.setScene(
      new Battle(this.engine, {
        party: this.buildBattleParty(),
        enemies,
        summons: SUMMONS,
        onEnd: (result) => this.onBattleEnd(result, group, flag),
      })
    );
  }

  onBattleEnd(result, group, flag) {
    if (result.victory) {
      for (const member of result.party) {
        const saved = this.state.party.find((entry) => entry.id === member.id);
        if (saved) {
          saved.hp = member.hp;
          saved.pp = member.pp;
        }
      }
      this.state.exp += group.exp || 0;
      this.state.coins += group.coins || 0;
      if (flag) this.state.flags[flag] = true;
      saveGame(this.state);
      this.engine.setScene(this);
      return;
    }

    // Defeat: wake at the town spawn with a full party. No progress is lost.
    this.healParty();
    const spawn = this.mapDef.spawn;
    this.state.pos = { map: this.mapDef.id, x: spawn.x, y: spawn.y, facing: spawn.facing };
    saveGame(this.state);
    this.engine.setScene(this);
    this.dialogue.open({
      speaker: 'Healing Circle',
      lines: ['The party falls, then wakes by the rune circle, whole again.'],
    });
  }

  // ---------- Draw ----------

  camera() {
    const { width: W, height: H } = this.engine;
    const p = this.player;
    return {
      x: clamp(p.px + TS / 2 - W / 2, 0, Math.max(0, this.map.pixelWidth - W)),
      y: clamp(p.py + TS / 2 - H / 2, 0, Math.max(0, this.map.pixelHeight - H)),
    };
  }

  draw(ctx) {
    const { width: W, height: H, time } = this.engine;
    ctx.fillStyle = '#0a0f1d';
    ctx.fillRect(0, 0, W, H);

    const cam = this.camera();
    const camX = Math.round(cam.x);
    const camY = Math.round(cam.y);
    this.map.draw(ctx, { x: camX, y: camY }, time, W, H);

    const p = this.player;
    const drawList = this.map.npcs.map((npc) => ({
      sortY: npc.y * TS,
      fn: () => this.drawNpc(ctx, npc, p),
    }));
    drawList.push({ sortY: p.py + TS, fn: () => this.drawPlayer(ctx) });
    drawList.sort((a, b) => a.sortY - b.sortY);

    ctx.save();
    ctx.translate(-camX, -camY);
    for (const item of drawList) item.fn();
    ctx.restore();

    const tagWidth = Math.max(76, this.map.name.length * 8 + 22);
    ctx.fillStyle = 'rgba(8, 12, 24, 0.58)';
    ctx.fillRect(8, 8, tagWidth, 22);
    drawText(ctx, this.map.name, 17, 11, { size: 12, color: '#f7e8bf', weight: 'bold' });

    if (this.dialogue.active) this.dialogue.draw(ctx, W, H);
  }

  drawPlayer(ctx) {
    const p = this.player;
    const set = SPRITES.characters.aren;
    const sprite = set[p.facing] || set.down;
    const bob = p.moving ? -Math.round(Math.sin(p.t * Math.PI) * 2) : 0;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.beginPath();
    ctx.ellipse(p.px + 16, p.py + 29, 10, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(sprite, Math.round(p.px), Math.round(p.py + bob), TS, TS);
  }

  drawNpc(ctx, npc, player) {
    const set = SPRITES.characters[npc.sprite];
    const sprite = set && (set[npc.facing || 'down'] || set.down);
    if (!sprite) return;
    const x = npc.x * TS;
    const y = npc.y * TS;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.beginPath();
    ctx.ellipse(x + 16, y + 29, 10, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    const idle = npc.id === 'golem' ? Math.round(Math.sin(this.time * 1.4) * 1) : 0;
    ctx.drawImage(sprite, x, y + idle, TS, TS);

    const adjacent = Math.abs(npc.x - player.x) + Math.abs(npc.y - player.y) === 1;
    if (adjacent && !this.dialogue.active) {
      drawText(ctx, npc.name, x + 16, y - 9, { size: 10, align: 'center', color: '#ffe9b0' });
    }
  }
}
