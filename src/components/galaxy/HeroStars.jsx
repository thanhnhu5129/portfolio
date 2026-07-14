import { useEffect, useRef } from 'react';
import {
  fitCanvas,
  startLoop,
  prefersReducedMotion,
  isTouchDevice,
  randomStarColor,
  drawSparkle,
  drawDot,
} from '../../effects/starfield';

/**
 * Main galaxy layer: twinkling stars (mix of dots and 4-point sparkles)
 * plus an occasional shooting star streaking across the sky.
 */
export default function HeroStars() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let { width, height } = fitCanvas(canvas);

    const density = isTouchDevice() ? 0.6 : 1;
    const count = Math.round((width * height) / 18000 * density);

    const makeStar = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.5 + Math.random() * 1.6,
      base: 0.25 + Math.random() * 0.45,
      amp: 0.2 + Math.random() * 0.35,
      speed: 0.0004 + Math.random() * 0.0012,
      phase: Math.random() * Math.PI * 2,
      sparkle: Math.random() < 0.12,
      color: randomStarColor(),
    });

    let stars = Array.from({ length: count }, makeStar);

    // --- shooting stars ---
    let meteors = [];
    let nextMeteorAt = performance.now() + 3000 + Math.random() * 5000;

    const spawnMeteor = () => {
      const fromLeft = Math.random() < 0.5;
      const angle = (fromLeft ? 1 : -1) * (Math.PI / 5 + Math.random() * 0.3);
      const speed = 9 + Math.random() * 6;
      meteors.push({
        x: fromLeft ? -60 : width + 60,
        y: Math.random() * height * 0.5,
        vx: Math.cos(angle) * speed * (fromLeft ? 1 : 1),
        vy: Math.abs(Math.sin(angle)) * speed * 0.5,
        life: 1,
        trail: 90 + Math.random() * 60,
      });
    };

    const drawMeteor = (m) => {
      const tx = m.x - m.vx * (m.trail / 10);
      const ty = m.y - m.vy * (m.trail / 10);
      const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
      grad.addColorStop(0, `rgba(255, 244, 214, ${0.9 * m.life})`);
      grad.addColorStop(1, 'rgba(255, 244, 214, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      drawDot(ctx, m.x, m.y, 1.6, m.life, '#fff4d6');
    };

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        if (s.sparkle) drawSparkle(ctx, s.x, s.y, s.r * 3, s.base, s.color);
        else drawDot(ctx, s.x, s.y, s.r, s.base, s.color);
      }
    };

    const onResize = () => {
      ({ width, height } = fitCanvas(canvas));
      stars = Array.from(
        { length: Math.round((width * height) / 18000 * density) },
        makeStar
      );
      if (prefersReducedMotion()) renderStatic();
    };
    window.addEventListener('resize', onResize);

    if (prefersReducedMotion()) {
      renderStatic();
      return () => window.removeEventListener('resize', onResize);
    }

    const stop = startLoop((t) => {
      ctx.clearRect(0, 0, width, height);

      // twinkling stars
      for (const s of stars) {
        const alpha = Math.max(
          0.05,
          s.base + Math.sin(t * s.speed + s.phase) * s.amp
        );
        if (s.sparkle) {
          const r = s.r * 3 * (0.85 + 0.15 * Math.sin(t * s.speed + s.phase));
          drawSparkle(ctx, s.x, s.y, r, alpha, s.color);
        } else {
          drawDot(ctx, s.x, s.y, s.r, alpha, s.color);
        }
      }

      // shooting stars
      if (t > nextMeteorAt) {
        spawnMeteor();
        nextMeteorAt = t + 4000 + Math.random() * 5000;
      }
      meteors = meteors.filter((m) => m.life > 0.02);
      for (const m of meteors) {
        m.x += m.vx;
        m.y += m.vy;
        m.life *= 0.985;
        if (m.x < -200 || m.x > width + 200 || m.y > height + 200) m.life = 0;
        drawMeteor(m);
      }
    });

    return () => {
      stop();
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
        zIndex: 1,
      }}
    />
  );
}
