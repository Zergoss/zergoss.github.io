export const HUMAN_X = 'X';
export const PLAYER_O = 'O';

// All 8 winning lines, expressed as board index triples (0..8).
export const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];
