export const overlay = document.getElementById('overlay');
export const startBtn = document.getElementById('startBtn');
export const scoreVal = document.getElementById('scoreVal');
export const heartsEl = document.getElementById('hearts');

export function updateScoreDisplay(score) {
  scoreVal.textContent = score;
}

export function updateHearts(lives) {
  heartsEl.innerHTML = '♥'.repeat(lives) + '<span style="opacity:0.25">' + '♥'.repeat(3 - lives) + '</span>';
}

/** Swap the overlay to the "out of eggs" screen and wire up its retry button. */
export function showGameOverOverlay(score, onRetry) {
  overlay.innerHTML = `
    <h1>OUT OF EGGS!</h1>
    <p class="big">Score: ${score}</p>
    <p>Clucky dropped one too many. Give it another go?</p>
    <button id="retryBtn">Play Again</button>
  `;
  overlay.classList.remove('hidden');
  document.getElementById('retryBtn').addEventListener('click', onRetry);
}
