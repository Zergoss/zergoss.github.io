import './style.css';
import { state } from './game/state.js';
import { boardEl, diffRow, cellEls, initBoard, renderBoard, renderStatus, renderScores } from './game/ui.js';
import { handleMove, newGame } from './game/controller.js';

initBoard(handleMove);

/* =====================================================================
   SETTINGS, KEYBOARD NAV & THEME
   ===================================================================== */

// Mode selector (2 players vs computer)
document.querySelectorAll('[data-mode]').forEach(btn => {
  btn.addEventListener('click', () => {
    state.mode = btn.dataset.mode;
    document.querySelectorAll('[data-mode]').forEach(b => {
      const on = b === btn;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on);
    });
    diffRow.classList.toggle('hidden', state.mode !== 'cpu');
    newGame();
  });
});

// Difficulty selector
document.querySelectorAll('[data-diff]').forEach(btn => {
  btn.addEventListener('click', () => {
    state.difficulty = btn.dataset.diff;
    document.querySelectorAll('[data-diff]').forEach(b => {
      const on = b === btn;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on);
    });
    newGame();
  });
});

document.getElementById('new-game').addEventListener('click', newGame);
document.getElementById('reset-scores').addEventListener('click', () => {
  state.scores = { X: 0, O: 0, D: 0 };
  renderScores();
});

// Keyboard navigation across the grid (arrow keys move focus).
boardEl.addEventListener('keydown', (e) => {
  const idx = cellEls.indexOf(document.activeElement);
  if (idx === -1) return;
  let next = -1;
  if (e.key === 'ArrowRight') next = (idx + 1) % 9;
  else if (e.key === 'ArrowLeft') next = (idx + 8) % 9;
  else if (e.key === 'ArrowDown') next = (idx + 3) % 9;
  else if (e.key === 'ArrowUp') next = (idx + 6) % 9;
  if (next !== -1) { e.preventDefault(); cellEls[next].focus(); }
});

// Theme toggle (dark <-> light)
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  const root = document.documentElement;
  const light = root.getAttribute('data-theme') === 'light';
  root.setAttribute('data-theme', light ? 'dark' : 'light');
  themeToggle.textContent = light ? '🌙' : '☀️';
});

// ---- Initial paint ----
renderBoard();
renderStatus();
renderScores();
