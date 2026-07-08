export function spawnEgg(state) {
  const lane = Math.floor(Math.random() * 3);
  state.egg = {
    lane,
    x: state.laneX[lane],
    y: -30,
    speed: state.baseSpeed,
    wobble: Math.random() * Math.PI * 2
  };
}

export function drawEgg(ctx, egg, state) {
  const wob = Math.sin(egg.wobble) * 3;
  ctx.save();
  ctx.translate(egg.x + wob, egg.y);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.beginPath();
  ctx.ellipse(0, Math.max(0, state.groundY - egg.y) < 40 ? state.groundY - egg.y : 60, 12, 4, 0, 0, Math.PI * 2);
  ctx.restore();

  ctx.save();
  ctx.translate(egg.x + wob, egg.y);
  const eg = ctx.createLinearGradient(-9, -12, 9, 12);
  eg.addColorStop(0, '#FFFDF6');
  eg.addColorStop(1, '#F2DFC0');
  ctx.fillStyle = eg;
  ctx.beginPath();
  ctx.ellipse(0, 0, 10, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(58,36,24,0.25)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // speckles
  ctx.fillStyle = 'rgba(194,155,102,0.5)';
  ctx.beginPath(); ctx.arc(-3, -4, 1.3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(4, 2, 1, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-1, 6, 1.1, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
