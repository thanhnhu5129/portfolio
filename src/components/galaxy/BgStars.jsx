import { useEffect, useRef } from 'react';
import {
  fitCanvas,
  startLoop,
  prefersReducedMotion,
  isTouchDevice,
  randomStarColor,
} from '../../effects/starfield';

/**
 * Fixed background layer: small dim stars drifting very slowly.
 */
export default function BgStars() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let { width, height } = fitCanvas(canvas);

    const density = isTouchDevice() ? 0.6 : 1;
    const count = Math.round((width * height) / 12000 * density);

    const makeStar = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.3 + Math.random() * 0.9,
      alpha: 0.15 + Math.random() * 0.4,
      drift: 0.01 + Math.random() * 0.03,
      color: randomStarColor(),
    });

    let stars = Array.from({ length: count }, makeStar);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const onResize = () => {
      ({ width, height } = fitCanvas(canvas));
      stars = Array.from(
        { length: Math.round((width * height) / 12000 * density) },
        makeStar
      );
      if (prefersReducedMotion()) render();
    };
    window.addEventListener('resize', onResize);

    if (prefersReducedMotion()) {
      render();
      return () => window.removeEventListener('resize', onResize);
    }

    const stop = startLoop(() => {
      for (const s of stars) {
        s.y += s.drift;
        if (s.y > height + 2) {
          s.y = -2;
          s.x = Math.random() * width;
        }
      }
      render();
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
        zIndex: 0,
      }}
    />
  );
}
