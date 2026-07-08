export function bindControls(canvas, state) {
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { state.control = 'left'; }
    else if (e.key === 'ArrowRight') { state.control = 'right'; }
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' && state.control === 'left') { state.control = 'neutral'; }
    else if (e.key === 'ArrowRight' && state.control === 'right') { state.control = 'neutral'; }
  });

  function touchHandler(activate) {
    return function (e) {
      e.preventDefault();
      if (!state.running) return;
      if (!activate) { state.control = 'neutral'; return; }
      const touch = e.touches ? e.touches[0] : e;
      const rect = canvas.getBoundingClientRect();
      const relX = (touch.clientX - rect.left) / rect.width;
      state.control = relX < 0.5 ? 'left' : 'right';
    };
  }
  canvas.addEventListener('touchstart', touchHandler(true), { passive: false });
  canvas.addEventListener('touchmove', touchHandler(true), { passive: false });
  canvas.addEventListener('touchend', touchHandler(false), { passive: false });
  canvas.addEventListener('touchcancel', touchHandler(false), { passive: false });

  // mouse fallback for desktop testing
  let mouseDown = false;
  canvas.addEventListener('mousedown', (e) => {
    mouseDown = true;
    const rect = canvas.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    state.control = relX < 0.5 ? 'left' : 'right';
  });
  window.addEventListener('mousemove', (e) => {
    if (!mouseDown || !state.running) return;
    const rect = canvas.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    state.control = relX < 0.5 ? 'left' : 'right';
  });
  window.addEventListener('mouseup', () => {
    mouseDown = false;
    state.control = 'neutral';
  });
}
