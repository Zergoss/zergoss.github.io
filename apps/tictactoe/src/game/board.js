import { WIN_LINES } from './constants.js';

/**
 * Inspect a board and return the winner info, if any.
 * @returns {{winner:'X'|'O', line:number[]} | null}
 */
export function checkWinner(board) {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    // A line wins if all three cells are filled with the same mark.
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  return null;
}

/** True when every cell is filled. */
export function isBoardFull(board) {
  return board.every(cell => cell !== null);
}

/** Indices of all empty cells. */
export function emptyCells(board) {
  const cells = [];
  for (let i = 0; i < 9; i++) if (!board[i]) cells.push(i);
  return cells;
}
