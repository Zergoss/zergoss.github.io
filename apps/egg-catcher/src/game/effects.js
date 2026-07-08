export function drawCatchBursts(ctx, state) {
  state.catchFlash.forEach(f => {
    ctx.save();
    ctx.globalAlpha = Math.max(0, f.t / 0.5);
    ctx.fillStyle = '#F2A93B';
    ctx.font = 'bold 16px Courier New';
    ctx.textAlign = 'center';
    ctx.fillText('+1', f.x, f.y - (0.5 - f.t) * 40 - 10);
    ctx.restore();
  });
}

export function drawMissFlash(ctx, state) {
  if (state.missFlash > 0) {
    ctx.fillStyle = `rgba(216,72,46,${state.missFlash * 0.35})`;
    ctx.fillRect(0, 0, state.W, state.H);
  }
}
