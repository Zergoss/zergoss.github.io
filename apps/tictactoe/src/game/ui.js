import { HUMAN_X } from './constants.js';
import { state } from './state.js';

export const boardEl   = document.getElementById('board');
export const statusEl  = document.getElementById('status');
export const scoreXEl  = document.getElementById('score-x');
export const scoreOEl  = document.getElementById('score-o');
export const scoreDEl  = document.getElementById('score-d');
export const diffRow   = document.getElementById('difficulty-row');

// Build the 9 cell buttons once; we reuse them for the life of the page.
export const cellEls = [];
export function initBoard(onCellClick) {
  for (let i = 0; i < 9; i++) {
    const btn = document.createElement('button');
    btn.className = 'cell';
    btn.setAttribute('role', 'gridcell');
    btn.dataset.index = i;
    btn.setAttribute('aria-label', `Cell ${i + 1}, empty`);
    btn.addEventListener('click', () => onCellClick(i));
    boardEl.appendChild(btn);
    cellEls.push(btn);
  }
}

/** Sync the entire board UI from `state.board`. */
export function renderBoard() {
  state.board.forEach((mark, i) => {
    const cell = cellEls[i];
    const filled = mark !== null;
    // Only inject markup when it changes, so the pop animation fires once.
    if (filled && !cell.classList.contains('filled')) {
      cell.innerHTML = `<span class="mark">${mark}</span>`;
      cell.classList.add('filled', mark.toLowerCase());
    } else if (!filled) {
      cell.innerHTML = '';
      cell.classList.remove('filled', 'x', 'o', 'win');
    }
    cell.disabled = filled || !state.active;
    cell.setAttribute('aria-label', `Cell ${i + 1}, ${filled ? mark : 'empty'}`);
  });

  // Highlight the winning line, if there is one.
  if (state.winningLine) {
    state.winningLine.forEach(i => cellEls[i].classList.add('win'));
  }
}

/** Update the status line (turn indicator or result). */
export function renderStatus(message) {
  if (message) { statusEl.innerHTML = message; return; }
  const cls = state.current === HUMAN_X ? 'mark-x' : 'mark-o';
  statusEl.innerHTML = `Player <span class="${cls}">${state.current}</span>'s turn`;
}

/** Update the scoreboard numbers. */
export function renderScores() {
  scoreXEl.textContent = state.scores.X;
  scoreOEl.textContent = state.scores.O;
  scoreDEl.textContent = state.scores.D;
}

/** Temporarily disable the board (e.g. while the AI is "thinking"). */
export function lockBoard(locked) {
  cellEls.forEach((cell, i) => {
    cell.disabled = locked || state.board[i] !== null || !state.active;
  });
}
