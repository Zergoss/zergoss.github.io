function drawCloud(ctx, x, y, scale) {
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.beginPath();
  ctx.ellipse(x, y, 26 * scale, 14 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 22 * scale, y + 4 * scale, 20 * scale, 12 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x - 20 * scale, y + 4 * scale, 18 * scale, 11 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function drawBackground(ctx, state) {
  const { W, H, groundY, laneX } = state;

  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#FFD9A0');
  grad.addColorStop(1, '#FFB870');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // sun
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.beginPath();
  ctx.arc(W * 0.82, H * 0.14, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFF3D6';
  ctx.beginPath();
  ctx.arc(W * 0.82, H * 0.14, 34, 0, Math.PI * 2);
  ctx.fill();

  // clouds
  drawCloud(ctx, W * 0.18, H * 0.12, 1);
  drawCloud(ctx, W * 0.55, H * 0.22, 0.7);

  // barn silhouette
  ctx.fillStyle = '#C1440E';
  ctx.beginPath();
  ctx.moveTo(W * 0.02, groundY);
  ctx.lineTo(W * 0.02, groundY - 70);
  ctx.lineTo(W * 0.10, groundY - 100);
  ctx.lineTo(W * 0.18, groundY - 70);
  ctx.lineTo(W * 0.18, groundY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8E3009';
  ctx.fillRect(W * 0.085, groundY - 40, W * 0.03, 40);

  // ground
  const gGrad = ctx.createLinearGradient(0, groundY, 0, H);
  gGrad.addColorStop(0, '#8AA35C');
  gGrad.addColorStop(1, '#6B8447');
  ctx.fillStyle = gGrad;
  ctx.fillRect(0, groundY, W, H - groundY);

  // lane markers (soft)
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 8]);
  laneX.forEach(lx => {
    ctx.beginPath();
    ctx.moveTo(lx, groundY);
    ctx.lineTo(lx, H);
    ctx.stroke();
  });
  ctx.setLineDash([]);
}
