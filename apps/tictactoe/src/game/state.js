import { HUMAN_X } from './constants.js';

// Single source of truth for all mutable game data.
export const state = {
  board: Array(9).fill(null), // null | 'X' | 'O'
  current: HUMAN_X,           // whose turn it is
  active: true,               // false once the game has ended
  mode: '2p',                 // '2p' | 'cpu'
  difficulty: 'hard',         // 'easy' | 'hard'
  winningLine: null,          // array of 3 indices when someone wins
  scores: { X: 0, O: 0, D: 0 }
};
