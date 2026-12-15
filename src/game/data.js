// Demo game data: party, skills, Djinn, Summons, enemies, encounters and one map.
// Everything here is plain data, so new games can be built by copying this file.

export const ELEMENTS = ['venus', 'mars', 'jupiter', 'mercury'];

export const PARTY = [
  {
    id: 'aren',
    name: 'Aren',
    element: 'venus',
    hp: 98,
    pp: 30,
    atk: 34,
    def: 22,
    spd: 22,
    skills: [
      { id: 'quake', name: 'Quake', element: 'venus', pp: 6, power: 20, target: 'allEnemies' },
      { id: 'spire', name: 'Spire', element: 'venus', pp: 4, power: 26, target: 'enemy' },
    ],
    djinn: [
      { id: 'granite', name: 'Granite', element: 'venus' },
      { id: 'quartz', name: 'Quartz', element: 'venus' },
    ],
  },
  {
    id: 'maren',
    name: 'Maren',
    element: 'mars',
    hp: 106,
    pp: 28,
    atk: 32,
    def: 24,
    spd: 18,
    skills: [
      { id: 'flare', name: 'Flare', element: 'mars', pp: 4, power: 27, target: 'enemy' },
      { id: 'firestorm', name: 'Firestorm', element: 'mars', pp: 7, power: 21, target: 'allEnemies' },
    ],
    djinn: [
      { id: 'ember', name: 'Ember', element: 'mars' },
      { id: 'kindle', name: 'Kindle', element: 'mars' },
    ],
  },
  {
    id: 'mira',
    name: 'Mira',
    element: 'mercury',
    hp: 78,
    pp: 36,
    atk: 22,
    def: 16,
    spd: 24,
    skills: [
      { id: 'cure', name: 'Cure', element: 'mercury', pp: 5, power: 42, target: 'ally' },
      { id: 'iceshard', name: 'Ice Shard', element: 'mercury', pp: 4, power: 25, target: 'enemy' },
    ],
    djinn: [
      { id: 'mist', name: 'Mist', element: 'mercury' },
      { id: 'rime', name: 'Rime', element: 'mercury' },
    ],
  },
  {
    id: 'zeph',
    name: 'Zeph',
    element: 'jupiter',
    hp: 86,
    pp: 32,
    atk: 25,
    def: 15,
    spd: 28,
    skills: [
      { id: 'spark', name: 'Spark', element: 'jupiter', pp: 4, power: 26, target: 'enemy' },
      { id: 'gale', name: 'Gale', element: 'jupiter', pp: 7, power: 19, target: 'allEnemies' },
    ],
    djinn: [
      { id: 'breeze', name: 'Breeze', element: 'jupiter' },
      { id: 'zephyr', name: 'Zephyr', element: 'jupiter' },
    ],
  },
];

// Standby Djinn of one element pay for a Summon. Spent Djinn recover over two rounds.
export const SUMMONS = {
  venus: [
    { name: 'Crag', cost: 1, power: 34 },
    { name: 'Titan', cost: 2, power: 82 },
  ],
  mars: [
    { name: 'Cinder', cost: 1, power: 34 },
    { name: 'Phoenix', cost: 2, power: 86 },
  ],
  jupiter: [
    { name: 'Squall', cost: 1, power: 34 },
    { name: 'Tempest', cost: 2, power: 84 },
  ],
  mercury: [
    { name: 'Ripple', cost: 1, power: 32 },
    { name: 'Leviathan', cost: 2, power: 80 },
  ],
};

export const ENEMIES = {
  slime: {
    key: 'slime',
    name: 'Gel Slime',
    spriteKey: 'slime',
    element: 'mercury',
    weak: 'mars',
    hp: 48,
    atk: 17,
    def: 8,
    spd: 13,
    exp: 12,
    coins: 6,
    scale: 3,
    skill: { name: 'Splash', element: 'mercury', power: 14 },
  },
  bat: {
    key: 'bat',
    name: 'Cave Bat',
    spriteKey: 'bat',
    element: 'jupiter',
    weak: 'venus',
    hp: 38,
    atk: 19,
    def: 6,
    spd: 21,
    exp: 11,
    coins: 5,
    scale: 3,
    skill: { name: 'Screech', element: 'jupiter', power: 14 },
  },
  golem: {
    key: 'golem',
    name: 'Stone Golem',
    spriteKey: 'golem',
    element: 'venus',
    weak: 'jupiter',
    hp: 210,
    atk: 31,
    def: 18,
    spd: 11,
    exp: 80,
    coins: 60,
    scale: 4,
    skill: { name: 'Boulder', element: 'venus', power: 22 },
  },
};

export const ENCOUNTER_GROUPS = [
  { id: 'slimes', enemies: ['slime', 'slime'], exp: 24, coins: 12, weight: 3 },
  { id: 'bats', enemies: ['bat', 'bat'], exp: 22, coins: 10, weight: 2 },
  { id: 'mixed', enemies: ['slime', 'bat'], exp: 23, coins: 11, weight: 2 },
];

export const BOSS_GROUPS = {
  golem: { id: 'golem', enemies: ['golem', 'slime'], exp: 92, coins: 66 },
};

// ---------- Map ----------

const TILE_CHARS = {
  '.': 0, // grass
  ',': 1, // flowers
  ':': 2, // path
  '~': 3, // water
  T: 4, // tree
  R: 5, // roof
  W: 6, // wall
  D: 7, // door
  '=': 8, // bridge
  G: 9, // tall grass
  O: 10, // rock
  '*': 11, // rune circle
  S: 12, // sand
  '#': 13, // hedge
};

const MAP_WIDTH = 26;
const MAP_HEIGHT = 20;

const MAP_ROWS = [
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
  'T...~~....,,,....,,,.....T',
  'T...~~.RRR......RRR......T',
  'T...~~.WDW......WDW......T',
  'T...~~..:........:.......T',
  'T...~~..:........:.......T',
  'T...~~..:........:.......T',
  'T...~~..:........:.......T',
  'T...==::::::::::::::::...T',
  'T...~~..:........:.......T',
  'T...~~..:........:.......T',
  'T...~~..:.....GGGGG......T',
  'T...~~..:.*...GGGGG......T',
  'T...~~..:.....GGGGG......T',
  'T...~~..:.....GGGGG......T',
  'T...~~..:........,.......T',
  'T...~~..::::::::::::::...T',
  'T...~~...................T',
  'T...~~...................T',
  'TTTTTTTTTTTTTTTTTTTTTTTTTT',
];

function buildGround(rows, width) {
  const ground = [];
  rows.forEach((row, y) => {
    if (row.length !== width) {
      throw new Error(`Map row ${y} has ${row.length} cells, expected ${width}`);
    }
    for (const ch of row) {
      const id = TILE_CHARS[ch];
      if (id === undefined) throw new Error(`Unknown map tile "${ch}" on row ${y}`);
      ground.push(id);
    }
  });
  return ground;
}

export const MAP = {
  id: 'hearthvale',
  name: 'Hearthvale',
  width: MAP_WIDTH,
  height: MAP_HEIGHT,
  tileSize: 32,
  spawn: { x: 12, y: 10, facing: 'down' },
  ground: buildGround(MAP_ROWS, MAP_WIDTH),
  npcs: [
    {
      id: 'elder',
      name: 'Elder Rowan',
      x: 11,
      y: 9,
      facing: 'down',
      sprite: 'elder',
      pages: [
        'Welcome to Hearthvale, travelers. The glowing circle to the south heals wounds and saves your journey.',
        'Tall grass hides wild monsters. Walk into it to start a battle. The stone golem to the east is a harder test.',
        'In battle, unleash a Djinn to move it to standby. Then call a Summon to spend that standby power.',
      ],
    },
    {
      id: 'lira',
      name: 'Lira',
      x: 15,
      y: 15,
      facing: 'down',
      sprite: 'lira',
      pages: [
        'Watch the enemy weakness. Fire burns Gel Slimes. Wind cracks the Stone Golem.',
        'Psynergy costs PP. Cure mends one ally. Defend halves the damage you take in a round.',
      ],
    },
    {
      id: 'golem',
      name: 'Stone Golem',
      x: 21,
      y: 12,
      facing: 'down',
      sprite: 'golem',
      pages: (state) =>
        state.flags.golemDown
          ? ['The golem rests. Its rune heart is quiet.']
          : ['The stone golem groans and rises. Its rune heart glows bright!'],
      battle: { flag: 'golemDown', group: 'golem' },
    },
  ],
  triggers: [{ x: 10, y: 12, type: 'heal' }],
};

export const MAPS = { hearthvale: MAP };

export function createState() {
  return {
    party: PARTY.map((member) => ({ id: member.id, hp: member.hp, pp: member.pp })),
    flags: {},
    coins: 0,
    exp: 0,
    pos: { map: MAP.id, x: MAP.spawn.x, y: MAP.spawn.y, facing: MAP.spawn.facing },
  };
}
