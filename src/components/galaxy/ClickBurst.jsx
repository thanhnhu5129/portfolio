import { useEffect, useRef } from 'react';
import {
  fitCanvas,
  startLoop,
  prefersReducedMotion,
  randomStarColor,
  drawSparkle,
  drawDot,
} from '../../effects/starfield';

/**
 * Fullscreen overlay: clicking anywhere fires a radial burst of
 * star particles from the click point.
 */
export default function ClickBurst() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let { width, height } = fitCanvas(canvas);

    let particles = [];

    const burst = (x, y) => {
      const n = 40 + Math.floor(Math.random() * 40);
      for (let i = 0; i < n; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.5 + Math.random() * 7;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.5 + Math.random() * 4.5,
          life: 1,
          decay: 0.955 + Math.random() * 0.03,
          sparkle: Math.random() < 0.35,
          color: randomStarColor(),
        });
      }
    };

    const onClick = (e) => burst(e.clientX, e.clientY);
    const onResize = () => {
      ({ width, height } = fitCanvas(canvas));
    };

    window.addEventListener('click', onClick);
    window.addEventListener('resize', onResize);

    const stop = startLoop(() => {
      ctx.clearRect(0, 0, width, height);
      particles = particles.filter((p) => p.life > 0.02);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy = p.vy * 0.96 + 0.02; // slight gravity
        p.life *= p.decay;
        if (p.sparkle) {
          drawSparkle(ctx, p.x, p.y, p.r * 2 * p.life, p.life, p.color);
        } else {
          drawDot(ctx, p.x, p.y, p.r * p.life, p.life, p.color);
        }
      }
    });

    return () => {
      stop();
      window.removeEventListener('click', onClick);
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
        zIndex: 41,
      }}
    />
  );
}
