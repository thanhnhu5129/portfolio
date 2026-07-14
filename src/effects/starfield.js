// Shared helpers for the canvas galaxy effects.

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isTouchDevice = () =>
  window.matchMedia('(pointer: coarse)').matches;

// Star palette: warm white, pale gold, faint blue
export const STAR_COLORS = ['#f0ede6', '#ffe9c4', '#c9d8ff'];

export const randomStarColor = () =>
  STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];

/**
 * Resize a canvas to match its CSS size * devicePixelRatio (capped at 2).
 * Returns the drawable size in CSS pixels.
 */
export function fitCanvas(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const { clientWidth: w, clientHeight: h } = canvas;
  canvas.width = Math.max(1, Math.round(w * dpr));
  canvas.height = Math.max(1, Math.round(h * dpr));
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { width: w, height: h, dpr };
}

/**
 * requestAnimationFrame loop that pauses while the tab is hidden.
 * `draw(t)` receives the timestamp in ms. Returns a stop() function.
 */
export function startLoop(draw) {
  let rafId = 0;
  let running = true;

  const tick = (t) => {
    if (!running) return;
    if (!document.hidden) draw(t);
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);

  return () => {
    running = false;
    cancelAnimationFrame(rafId);
  };
}

/**
 * Draw a 4-point sparkle (diamond star) centred on (x, y).
 * `r` is the length of the long spikes in CSS px.
 */
export function drawSparkle(ctx, x, y, r, alpha, color) {
  const w = r * 0.22; // half-width of the short axis
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x + w * 0.4, y - w * 0.4, x + r, y);
  ctx.quadraticCurveTo(x + w * 0.4, y + w * 0.4, x, y + r);
  ctx.quadraticCurveTo(x - w * 0.4, y + w * 0.4, x - r, y);
  ctx.quadraticCurveTo(x - w * 0.4, y - w * 0.4, x, y - r);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** Draw a simple round star with a soft glow. */
export function drawDot(ctx, x, y, r, alpha, color) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = r * 3;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
