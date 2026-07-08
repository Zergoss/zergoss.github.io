import { HUMAN_X, PLAYER_O } from './constants.js';
import { state } from './state.js';
import { checkWinner, isBoardFull } from './board.js';
import { computeAIMove } from './ai.js';
import { cellEls, renderBoard, renderStatus, renderScores, lockBoard } from './ui.js';

/** Handle a move at `index` (from a click, key, or… not the AI path). */
export function handleMove(index) {
  // Ignore clicks on filled cells or after the game is over.
  if (!state.active || state.board[index]) return;

  placeMark(index, state.current);
  if (finishIfOver()) return;

  // Switch turns.
  state.current = state.current === HUMAN_X ? PLAYER_O : HUMAN_X;
  renderStatus();

  // If it's the computer's turn, let it move after a short, natural pause.
  if (state.mode === 'cpu' && state.current === PLAYER_O && state.active) {
    lockBoard(true);
    setTimeout(aiTurn, 380);
  }
}

/** Place a mark in the model and re-render that part of the board. */
export function placeMark(index, mark) {
  state.board[index] = mark;
  renderBoard();
}

/** The computer takes its turn. */
export function aiTurn() {
  const index = computeAIMove(state.board, state.difficulty);
  if (index === undefined || index < 0) return;
  placeMark(index, PLAYER_O);
  lockBoard(false);
  if (finishIfOver()) return;
  state.current = HUMAN_X;
  renderStatus();
}

/**
 * If the game has ended (win or draw), record it, announce it, and
 * return true. Otherwise return false.
 */
export function finishIfOver() {
  const result = checkWinner(state.board);
  if (result) {
    state.active = false;
    state.winningLine = result.line;
    state.scores[result.winner]++;
    renderBoard();
    renderScores();
    const cls = result.winner === HUMAN_X ? 'mark-x' : 'mark-o';
    const who = state.mode === 'cpu'
      ? (result.winner === HUMAN_X ? 'You win!' : 'Computer wins!')
      : `Player <span class="${cls}">${result.winner}</span> wins!`;
    renderStatus(`🎉 ${who}`);
    return true;
  }
  if (isBoardFull(state.board)) {
    state.active = false;
    state.scores.D++;
    renderScores();
    renderStatus("It's a draw! 🤝");
    return true;
  }
  return false;
}

/** Start a fresh round (scores are preserved). */
export function newGame() {
  state.board = Array(9).fill(null);
  state.current = HUMAN_X;
  state.active = true;
  state.winningLine = null;
  cellEls.forEach(c => c.classList.remove('win'));
  renderBoard();
  renderStatus();
}
