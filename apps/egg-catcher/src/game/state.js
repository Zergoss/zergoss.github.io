// Single source of truth for all mutable game data, plus the world
// dimensions/lanes derived from the canvas size.
export function createState(W, H) {
  // Lanes: 0 = left, 1 = center/neutral, 2 = right
  const laneX = [W * 0.22, W * 0.5, W * 0.78];
  const groundY = H * 0.82;
  const basketY = groundY - 26; // catch height

  return {
    W, H, laneX, groundY, basketY,

    control: 'neutral', // 'left' | 'neutral' | 'right'
    chickenX: laneX[1],
    chickenTargetLane: 1,
    chickenSquash: 0, // catch bounce animation
    chickenBob: 0,

    egg: null, // {lane, x, y, speed, wobble}
    score: 0,
    lives: 3,
    baseSpeed: 130, // px/sec
    running: false,
    spawnDelay: 0,
    lastTime: 0,
    missFlash: 0,
    catchFlash: []
  };
}
