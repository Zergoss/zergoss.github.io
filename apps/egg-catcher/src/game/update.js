import { spawnEgg } from './egg.js';
import { updateHearts, updateScoreDisplay } from './ui.js';

export function laneFromControl(c) {
  if (c === 'left') return 0;
  if (c === 'right') return 2;
  return 1;
}

export function resetGame(state) {
  state.score = 0;
  state.lives = 3;
  state.baseSpeed = 130;
  state.egg = null;
  state.spawnDelay = 0.4;
  state.control = 'neutral';
  state.chickenX = state.laneX[1];
  updateScoreDisplay(state.score);
  updateHearts(state.lives);
}

/** Advance the simulation by `dt` seconds. Calls `onGameOver` once lives run out. */
export function update(dt, state, onGameOver) {
  // chicken target
  state.chickenTargetLane = laneFromControl(state.control);
  const targetX = state.laneX[state.chickenTargetLane];
  state.chickenX += (targetX - state.chickenX) * Math.min(1, dt * 10);

  state.chickenBob += dt * 5;
  if (state.chickenSquash > 0) state.chickenSquash -= dt * 4;
  if (state.missFlash > 0) state.missFlash -= dt * 2;

  state.catchFlash = state.catchFlash.filter(f => (f.t -= dt) > 0);

  if (!state.egg) {
    state.spawnDelay -= dt;
    if (state.spawnDelay <= 0) spawnEgg(state);
    return;
  }

  state.egg.y += state.egg.speed * dt;
  state.egg.wobble += dt * 6;

  // check catch
  if (state.egg.y >= state.basketY - 10 && state.egg.y <= state.basketY + 16) {
    const laneMatch = (state.chickenTargetLane === state.egg.lane);
    const closeEnough = Math.abs(state.chickenX - state.egg.x) < 34;
    if (laneMatch && closeEnough) {
      state.score += 1;
      updateScoreDisplay(state.score);
      state.chickenSquash = 1;
      state.catchFlash.push({ x: state.egg.x, y: state.basketY, t: 0.5 });
      state.egg = null;
      state.spawnDelay = Math.max(0.35, 0.75 - state.score * 0.01);
      state.baseSpeed = Math.min(340, 130 + state.score * 7);
      return;
    }
  }

  if (state.egg.y > state.H + 20) {
    state.lives -= 1;
    updateHearts(state.lives);
    state.missFlash = 1;
    state.egg = null;
    state.spawnDelay = 0.5;
    if (state.lives <= 0) {
      onGameOver();
    }
  }
}
