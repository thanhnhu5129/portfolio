import { useEffect, useRef } from 'react';
import {
  fitCanvas,
  startLoop,
  prefersReducedMotion,
  isTouchDevice,
  randomStarColor,
  drawSparkle,
} from '../../effects/starfield';

const MAX_PARTICLES = 160;

/**
 * Fullscreen overlay: little sparkle stars spawn along the mouse path,
 * drift apart and fade out.
 */
export default function CursorTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (isTouchDevice() || prefersReducedMotion()) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let { width, height } = fitCanvas(canvas);

    let particles = [];
    let lastX = null;
    let lastY = null;

    const spawn = (x, y, dx, dy) => {
      if (particles.length >= MAX_PARTICLES) return;
      particles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: dx * 0.08 + (Math.random() - 0.5) * 0.6,
        vy: dy * 0.08 + (Math.random() - 0.5) * 0.6 - 0.15,
        r: 2 + Math.random() * 5,
        life: 1,
        decay: 0.94 + Math.random() * 0.03,
        spin: Math.random() * Math.PI,
        color: randomStarColor(),
      });
    };

    const onMove = (e) => {
      const dx = lastX === null ? 0 : e.clientX - lastX;
      const dy = lastY === null ? 0 : e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      // spawn count scales with cursor speed, capped
      const speed = Math.hypot(dx, dy);
      const n = Math.min(3, 1 + Math.floor(speed / 18));
      for (let i = 0; i < n; i++) spawn(e.clientX, e.clientY, dx, dy);
    };

    const onResize = () => {
      ({ width, height } = fitCanvas(canvas));
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('resize', onResize);

    const stop = startLoop(() => {
      ctx.clearRect(0, 0, width, height);
      particles = particles.filter((p) => p.life > 0.03);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.life *= p.decay;
        drawSparkle(ctx, p.x, p.y, p.r * p.life, p.life * 0.9, p.color);
      }
    });

    return () => {
      stop();
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 40,
      }}
    />
  );
}
