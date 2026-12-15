import { Engine } from '../engine/core.js';
import { Input } from '../engine/input.js';
import { loadGame } from '../engine/save.js';
import { createState } from './data.js';
import { TitleScene } from './title.js';
import { WorldScene } from './world.js';

const canvas = document.getElementById('screen');
const input = new Input(window);
input.bindTouch(document.getElementById('touch'));

const engine = new Engine({ canvas, input });
engine.state = createState();

function startNewGame() {
  engine.state = createState();
  engine.setScene(new WorldScene(engine));
}

function continueGame() {
  const saved = loadGame();
  if (!saved) {
    startNewGame();
    return;
  }
  engine.state = saved;
  engine.setScene(new WorldScene(engine));
}

function showTitle() {
  engine.setScene(
    new TitleScene(engine, {
      onNew: startNewGame,
      onContinue: continueGame,
      hasSave: () => !!loadGame(),
    })
  );
}

showTitle();
engine.start();

// Small handle for debugging and automated checks.
window.solara = { engine, input };
