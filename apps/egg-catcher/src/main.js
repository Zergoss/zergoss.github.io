import './style.css';
import { createState } from './game/state.js';
import { drawBackground } from './game/background.js';
import { drawChicken } from './game/chicken.js';
import { drawEgg } from './game/egg.js';
import { drawCatchBursts, drawMissFlash } from './game/effects.js';
import { update, resetGame } from './game/update.js';
import { bindControls } from './game/input.js';
import { overlay, startBtn, showGameOverOverlay } from './game/ui.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createState(canvas.width, canvas.height);

function render() {
  drawBackground(ctx, state);
  if (state.egg) drawEgg(ctx, state.egg, state);
  drawChicken(ctx, state);
  drawCatchBursts(ctx, state);
  drawMissFlash(ctx, state);
}

function loop(t) {
  if (!state.running) return;
  const dt = Math.min(0.05, (t - state.lastTime) / 1000);
  state.lastTime = t;
  update(dt, state, endGame);
  render();
  requestAnimationFrame(loop);
}

function startRun() {
  resetGame(state);
  overlay.classList.add('hidden');
  state.running = true;
  state.lastTime = performance.now();
  requestAnimationFrame(loop);
}

function endGame() {
  state.running = false;
  showGameOverOverlay(state.score, startRun);
}

bindControls(canvas, state);
startBtn.addEventListener('click', startRun);

// initial static render behind overlay
resetGame(state);
drawBackground(ctx, state);
drawChicken(ctx, state);
