// Procedural 16x16 pixel tiles. Each tile is painted once into a canvas.
// Tile ids match TILE_CHARS in data.js.
export const TALL_GRASS_ID = 9;
export const RUNE_ID = 11;

function tileCanvas(paint) {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  paint(ctx);
  return canvas;
}

function grassBase(ctx) {
  ctx.fillStyle = '#427b46';
  ctx.fillRect(0, 0, 16, 16);
  ctx.fillStyle = '#396d3d';
  for (const [x, y] of [[2, 3], [9, 1], [13, 6], [5, 9], [11, 12], [1, 14], [7, 15]]) ctx.fillRect(x, y, 2, 1);
  ctx.fillStyle = '#4f8f52';
  for (const [x, y] of [[6, 4], [12, 9], [3, 11], [14, 14], [8, 7]]) ctx.fillRect(x, y, 1, 1);
}

function dirtBase(ctx) {
  ctx.fillStyle = '#b99a68';
  ctx.fillRect(0, 0, 16, 16);
  ctx.fillStyle = '#a6865a';
  for (const [x, y] of [[2, 2], [10, 4], [6, 8], [13, 10], [3, 13], [9, 14]]) ctx.fillRect(x, y, 2, 1);
  ctx.fillStyle = '#cdb07e';
  for (const [x, y] of [[5, 5], [12, 2], [1, 9], [8, 11]]) ctx.fillRect(x, y, 1, 1);
}

function wallBase(ctx) {
  ctx.fillStyle = '#e2d2b0';
  ctx.fillRect(0, 0, 16, 16);
  ctx.fillStyle = '#d1be98';
  ctx.fillRect(0, 11, 16, 3);
  ctx.fillStyle = '#6d4c33';
  ctx.fillRect(0, 0, 16, 2);
  ctx.fillRect(0, 14, 16, 2);
  ctx.fillRect(0, 0, 2, 16);
  ctx.fillRect(14, 0, 2, 16);
}

function circle(ctx, x, y, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function waterFrame(shift) {
  return tileCanvas((ctx) => {
    ctx.fillStyle = '#2b5f9d';
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = '#3f78b8';
    ctx.fillRect((2 + shift) % 16, 3, 6, 1);
    ctx.fillRect((9 - shift + 16) % 16, 8, 5, 1);
    ctx.fillRect((4 + shift) % 16, 12, 4, 1);
    ctx.fillStyle = '#6fa8dd';
    ctx.fillRect((3 + shift) % 16, 4, 2, 1);
    ctx.fillRect((10 - shift + 16) % 16, 9, 2, 1);
  });
}

function grassBladeFrame(shift) {
  return tileCanvas((ctx) => {
    ctx.fillStyle = '#2f6a3a';
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = '#3c8748';
    for (let i = 0; i < 4; i++) {
      const x = (i * 4 + shift) % 16;
      ctx.fillRect(x, 9, 2, 7);
      ctx.fillRect((x + 2) % 16, 11, 2, 5);
    }
    ctx.fillStyle = '#5aa65e';
    for (let i = 0; i < 4; i++) {
      const x = (i * 4 + 2 + shift) % 16;
      ctx.fillRect(x, 6, 1, 6);
      ctx.fillRect((x + 1) % 16, 8, 1, 4);
    }
  });
}

function runeFrame(color) {
  return tileCanvas((ctx) => {
    ctx.fillStyle = '#cfc6b0';
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = '#b6ac94';
    ctx.fillRect(0, 0, 16, 1);
    ctx.fillRect(0, 15, 16, 1);
    ctx.fillRect(0, 0, 1, 16);
    ctx.fillRect(15, 0, 1, 16);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(8, 8, 5.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(8, 8, 2.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.fillRect(7, 1, 2, 2);
    ctx.fillRect(7, 13, 2, 2);
    ctx.fillRect(1, 7, 2, 2);
    ctx.fillRect(13, 7, 2, 2);
  });
}

export const TILES = [
  // 0 grass
  { name: 'grass', canvas: tileCanvas(grassBase), solid: false },
  // 1 flowers
  {
    name: 'flowers',
    canvas: tileCanvas((ctx) => {
      grassBase(ctx);
      const flowers = [
        [4, 4, '#f3a6c8'],
        [11, 9, '#ffe27a'],
        [7, 13, '#f3a6c8'],
      ];
      for (const [x, y, color] of flowers) {
        ctx.fillStyle = '#2f6a3a';
        ctx.fillRect(x, y + 2, 1, 2);
        ctx.fillStyle = color;
        ctx.fillRect(x - 1, y, 3, 2);
        ctx.fillRect(x, y - 1, 1, 4);
      }
    }),
    solid: false,
  },
  // 2 path
  { name: 'path', canvas: tileCanvas(dirtBase), solid: false },
  // 3 water (animated)
  { name: 'water', frames: [waterFrame(0), waterFrame(3)], frameTime: 0.55, solid: true },
  // 4 tree
  {
    name: 'tree',
    canvas: tileCanvas((ctx) => {
      grassBase(ctx);
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath();
      ctx.ellipse(8, 13, 5, 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5a3a22';
      ctx.fillRect(7, 10, 2, 6);
      circle(ctx, 8, 6, 6, '#1e4d2c');
      circle(ctx, 6, 4, 3, '#2f7a45');
      ctx.fillStyle = '#3f9455';
      ctx.fillRect(5, 3, 1, 1);
      ctx.fillRect(8, 2, 1, 1);
      ctx.fillRect(10, 5, 1, 1);
    }),
    solid: true,
  },
  // 5 roof
  {
    name: 'roof',
    canvas: tileCanvas((ctx) => {
      ctx.fillStyle = '#a5483c';
      ctx.fillRect(0, 0, 16, 16);
      ctx.fillStyle = '#bf5a4a';
      ctx.fillRect(0, 0, 16, 1);
      ctx.fillStyle = '#7e3229';
      for (const y of [4, 8, 12]) ctx.fillRect(0, y, 16, 1);
      for (let y = 0; y < 16; y += 4) {
        const shift = (y / 4) % 2 ? 0 : 8;
        ctx.fillRect(shift, y + 1, 1, 3);
        ctx.fillRect((shift + 8) % 16, y + 1, 1, 3);
      }
    }),
    solid: true,
  },
  // 6 wall
  { name: 'wall', canvas: tileCanvas(wallBase), solid: true },
  // 7 door
  {
    name: 'door',
    canvas: tileCanvas((ctx) => {
      wallBase(ctx);
      ctx.fillStyle = '#4a3020';
      ctx.fillRect(3, 3, 10, 13);
      ctx.fillStyle = '#7a5233';
      ctx.fillRect(4, 4, 8, 12);
      ctx.fillStyle = '#5c3c24';
      ctx.fillRect(7, 4, 1, 12);
      ctx.fillStyle = '#f0cf78';
      ctx.fillRect(10, 9, 2, 2);
    }),
    solid: true,
  },
  // 8 bridge
  {
    name: 'bridge',
    canvas: tileCanvas((ctx) => {
      ctx.fillStyle = '#9a6c40';
      ctx.fillRect(0, 0, 16, 16);
      ctx.fillStyle = '#b07f4d';
      ctx.fillRect(2, 1, 12, 2);
      ctx.fillRect(2, 6, 12, 2);
      ctx.fillRect(2, 11, 12, 2);
      ctx.fillStyle = '#6f4a2a';
      ctx.fillRect(0, 0, 2, 16);
      ctx.fillRect(14, 0, 2, 16);
      ctx.fillRect(3, 4, 1, 1);
      ctx.fillRect(8, 9, 1, 1);
      ctx.fillRect(12, 14, 1, 1);
    }),
    solid: false,
  },
  // 9 tall grass (animated, random encounters)
  {
    name: 'tall grass',
    frames: [grassBladeFrame(0), grassBladeFrame(2)],
    frameTime: 0.6,
    solid: false,
    encounter: 0.16,
  },
  // 10 rock
  {
    name: 'rock',
    canvas: tileCanvas((ctx) => {
      grassBase(ctx);
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath();
      ctx.ellipse(8, 14, 6, 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#7c808d';
      ctx.fillRect(4, 6, 8, 8);
      ctx.fillRect(5, 4, 6, 2);
      ctx.fillRect(3, 9, 10, 4);
      ctx.fillStyle = '#a4a8b4';
      ctx.fillRect(6, 5, 3, 2);
      ctx.fillRect(4, 8, 2, 1);
      ctx.fillStyle = '#5b5f6b';
      ctx.fillRect(4, 12, 9, 2);
    }),
    solid: true,
  },
  // 11 rune circle (healing + save trigger)
  { name: 'rune circle', frames: [runeFrame('#59c7e8'), runeFrame('#9fe8ff')], frameTime: 0.8, solid: false },
  // 12 sand
  {
    name: 'sand',
    canvas: tileCanvas((ctx) => {
      ctx.fillStyle = '#d9c58f';
      ctx.fillRect(0, 0, 16, 16);
      ctx.fillStyle = '#c8b37c';
      for (const [x, y] of [[3, 4], [9, 2], [6, 9], [12, 11], [2, 13], [10, 15]]) ctx.fillRect(x, y, 2, 1);
    }),
    solid: false,
  },
  // 13 hedge
  {
    name: 'hedge',
    canvas: tileCanvas((ctx) => {
      grassBase(ctx);
      circle(ctx, 4, 9, 4, '#22552f');
      circle(ctx, 11, 8, 4, '#22552f');
      circle(ctx, 8, 6, 4, '#22552f');
      ctx.fillStyle = '#2f7a45';
      ctx.fillRect(5, 8, 1, 1);
      ctx.fillRect(11, 5, 1, 1);
      ctx.fillRect(8, 10, 1, 1);
    }),
    solid: true,
  },
];
