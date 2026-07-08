import { HUMAN_X, PLAYER_O } from './constants.js';
import { checkWinner, isBoardFull, emptyCells } from './board.js';

/* ---------------------------------------------------------------------
   MINIMAX  — the unbeatable AI.
   The computer plays 'O' and tries to MAXIMISE its score; the human
   plays 'X' and is assumed to MINIMISE it. We recurse through every
   possible future board, score terminal states, and back the best
   value up the tree. `depth` rewards faster wins / slower losses so
   the AI prefers quick victories and drags out inevitable defeats.
   ------------------------------------------------------------------- */
export function minimax(board, isMaximizing, depth) {
  const result = checkWinner(board);
  if (result) return { score: (result.winner === PLAYER_O ? 10 - depth : depth - 10) };
  if (isBoardFull(board)) return { score: 0 }; // draw

  let best = { score: isMaximizing ? -Infinity : Infinity, index: -1 };

  for (const idx of emptyCells(board)) {
    board[idx] = isMaximizing ? PLAYER_O : HUMAN_X; // try this move
    const { score } = minimax(board, !isMaximizing, depth + 1);
    board[idx] = null; // undo (backtrack)

    if (isMaximizing ? score > best.score : score < best.score) {
      best = { score, index: idx };
    }
  }
  return best;
}

/** Choose the computer's move based on difficulty. Returns a cell index. */
export function computeAIMove(board, difficulty) {
  const options = emptyCells(board);
  if (difficulty === 'easy') {
    // Easy: pick a random empty cell.
    return options[Math.floor(Math.random() * options.length)];
  }
  // Hard: optimal play via minimax (computer maximises).
  return minimax(board, true, 0).index;
}
