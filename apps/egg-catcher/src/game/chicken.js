export function drawChicken(ctx, state) {
  const bobY = Math.sin(state.chickenBob * 2) * 2;
  const squashY = state.chickenSquash > 0 ? Math.sin(state.chickenSquash * Math.PI) * 6 : 0;
  const y = state.groundY - 4 + bobY - squashY;
  const x = state.chickenX;

  ctx.save();
  ctx.translate(x, y);

  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.beginPath();
  ctx.ellipse(0, 30, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // basket (behind/under body)
  ctx.save();
  ctx.translate(0, 20);
  ctx.fillStyle = '#C98A3B';
  ctx.beginPath();
  ctx.moveTo(-22, -2);
  ctx.lineTo(22, -2);
  ctx.lineTo(17, 14);
  ctx.lineTo(-17, 14);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#8E5A22';
  ctx.lineWidth = 2;
  ctx.stroke();
  // basket weave lines
  ctx.strokeStyle = 'rgba(142,90,34,0.6)';
  ctx.lineWidth = 1.5;
  for (let i = -14; i <= 14; i += 7) {
    ctx.beginPath();
    ctx.moveTo(i, -1);
    ctx.lineTo(i * 0.78, 13);
    ctx.stroke();
  }
  // basket rim
  ctx.strokeStyle = '#8E5A22';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-22, -2); ctx.lineTo(22, -2); ctx.stroke();
  ctx.restore();

  // legs
  ctx.strokeStyle = '#E0A03A';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-7, 8); ctx.lineTo(-9, 18);
  ctx.moveTo(7, 8); ctx.lineTo(9, 18);
  ctx.stroke();

  // tail feathers
  ctx.fillStyle = '#F5F0E4';
  ctx.beginPath();
  ctx.moveTo(-16, -6);
  ctx.quadraticCurveTo(-30, -14, -20, -22);
  ctx.quadraticCurveTo(-14, -14, -14, -4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(58,36,24,0.15)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // body
  const bodyGrad = ctx.createRadialGradient(-6, -14, 4, 0, -6, 26);
  bodyGrad.addColorStop(0, '#FFFFFF');
  bodyGrad.addColorStop(1, '#F2E9D8');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(0, -6, 19, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(58,36,24,0.2)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // wing
  ctx.fillStyle = '#E8DEC8';
  ctx.beginPath();
  ctx.ellipse(8, -4, 9, 12, 0.5, 0, Math.PI * 2);
  ctx.fill();

  // comb
  ctx.fillStyle = '#D8482E';
  ctx.beginPath();
  ctx.moveTo(-4, -24); ctx.lineTo(-1, -30); ctx.lineTo(2, -24);
  ctx.lineTo(4, -30); ctx.lineTo(7, -23);
  ctx.closePath();
  ctx.fill();

  // head
  ctx.fillStyle = '#FFFDF6';
  ctx.beginPath();
  ctx.arc(2, -22, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(58,36,24,0.2)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // beak
  ctx.fillStyle = '#F2A93B';
  ctx.beginPath();
  ctx.moveTo(10, -21);
  ctx.lineTo(19, -19);
  ctx.lineTo(10, -16);
  ctx.closePath();
  ctx.fill();

  // wattle
  ctx.fillStyle = '#D8482E';
  ctx.beginPath();
  ctx.ellipse(7, -14, 3, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // eye
  ctx.fillStyle = '#3A2418';
  ctx.beginPath();
  ctx.arc(5, -24, 1.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}
