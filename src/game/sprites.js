// Pixel sprites made from text patterns. No image files are needed.
import { flipSprite, makeSprite } from '../engine/gfx.js';

const DOWN = [
  '................',
  '.....HHHHHH.....',
  '....HHHHHHHH....',
  '....HSSSSSSH....',
  '....HSESSESH....',
  '....HSSSSSSH....',
  '.....SSSSSS.....',
  '....CCCCCCCC....',
  '...CCCCCCCCCC...',
  '...CSCCCCCCSC...',
  '...CCCCCCCCCC...',
  '....CCCCCCCC....',
  '....CCCCCCCC....',
  '....CCC..CCC....',
  '....BBB..BBB....',
  '....BBB..BBB....',
];

const UP = [
  '................',
  '.....HHHHHH.....',
  '....HHHHHHHH....',
  '....HHHHHHHH....',
  '....HHHHHHHH....',
  '....HHHHHHHH....',
  '.....HHHHHH.....',
  '....CCCCCCCC....',
  '...CCCCCCCCCC...',
  '...CSCCCCCCSC...',
  '...CCCCCCCCCC...',
  '....CCCCCCCC....',
  '....CCCCCCCC....',
  '....CCC..CCC....',
  '....BBB..BBB....',
  '....BBB..BBB....',
];

const SIDE = [
  '................',
  '.....HHHHHH.....',
  '....HHHHHHHH....',
  '....HHSSSSHH....',
  '....HHESSSHH....',
  '....HHSSSSHH....',
  '.....SSSSS......',
  '....CCCCCCC.....',
  '....CCCCCCCC....',
  '....CCCCCCSC....',
  '....CCCCCCC.....',
  '....CCCCCCC.....',
  '....CCCCCCC.....',
  '....CC.CCC......',
  '....BB.BBB......',
  '....BB.BBB......',
];

const SLIME = [
  '................',
  '................',
  '................',
  '......GGGG......',
  '....GGLLLLGG....',
  '...GLLLLLLLLG...',
  '..GLLLLLLLLLLG..',
  '..GLWWELLEWWLG..',
  '..GLLLLLLLLLLG..',
  '.GLLLLLLLLLLLLG.',
  '.GGGGGGGGGGGGGG.',
  'GGGGGGGGGGGGGGGG',
  'GGGGGGGGGGGGGGGG',
  'GGDGGGGGGGGGGDGG',
  '.GGGDGGGGGGDGGG.',
  '................',
];

const BAT = [
  '................',
  '................',
  'WW............WW',
  'WWWW...BB...WWWW',
  'WWWWW.BBBB.WWWWW',
  '.WWWWBBEEBBWWWW.',
  '..WWWBBBBBBWWW..',
  '...WW.BBBBB.WW..',
  '....W.BFBFB.W...',
  '......BBBBB.....',
  '.......BBB......',
  '.......BBB......',
  '................',
  '................',
  '................',
  '................',
];

const GOLEM = [
  '................',
  '.....GGGGGG.....',
  '....GGGGGGGG....',
  '...GGLLLLLLGG...',
  '...GLLELLELLG...',
  '...GLLLLLLLLG...',
  '...GGDDDDDDGG...',
  '..GGGGGGGGGGGG..',
  '.GGGGLLLLLLGGGG.',
  '.GGGGGDDDDGGGGG.',
  '..GGGGGGGGGGGG..',
  '..GGG.DDDD.GGG..',
  '..GGG.DDDD.GGG..',
  '.GGGG.DDDD.GGGG.',
  '.GGGG.GGGG.GGGG.',
  '................',
];

const PALETTES = {
  aren: { H: '#8a5a2b', S: '#f2c79b', E: '#231a2a', C: '#3f6fb5', B: '#4a3322' },
  maren: { H: '#3a2a4a', S: '#e8b88a', E: '#231a2a', C: '#b0483c', B: '#3a2a2a' },
  mira: { H: '#e0c56f', S: '#f6d3ae', E: '#2a2030', C: '#3f8f88', B: '#5a3d2a' },
  zeph: { H: '#d9d6e6', S: '#ecc3a0', E: '#2a2030', C: '#6a5aa8', B: '#3b3550' },
  elder: { H: '#cfcfd6', S: '#e6b98f', E: '#2a2030', C: '#7a5a8a', B: '#4a3a52' },
  lira: { H: '#2f2f40', S: '#c98f66', E: '#1e1a26', C: '#c98a3a', B: '#4a3624' },
};

const STONE_PALETTE = { G: '#7c808d', L: '#a4a8b4', D: '#5b5f6b', E: '#7fe3ff' };

function buildCharacter(palette) {
  const side = makeSprite(SIDE, palette);
  return {
    down: makeSprite(DOWN, palette),
    up: makeSprite(UP, palette),
    left: side,
    right: flipSprite(side),
  };
}

const characters = {};
for (const [key, palette] of Object.entries(PALETTES)) characters[key] = buildCharacter(palette);
characters.golem = buildCharacter(STONE_PALETTE);

export const SPRITES = {
  characters,
  enemies: {
    slime: makeSprite(SLIME, { G: '#3f8f8a', L: '#6fc7b8', W: '#ffffff', E: '#16232b', D: '#2c6b66' }),
    bat: makeSprite(BAT, { W: '#6a4b9c', B: '#3b2a5c', E: '#ffd65c', F: '#ffffff' }),
    golem: makeSprite(GOLEM, STONE_PALETTE),
  },
};
