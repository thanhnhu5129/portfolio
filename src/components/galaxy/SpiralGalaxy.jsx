import { useEffect, useRef } from 'react';
import {
  fitCanvas,
  startLoop,
  prefersReducedMotion,
  isTouchDevice,
  drawSparkle,
} from '../../effects/starfield';

// --- tuning ---
const ARMS = 2; // number of spiral arms
const WRAP = Math.PI * 6; // arms wind 3 full turns into the core
const RMIN = 0.045; // inner radius of the arms (fraction of Rmax)
const TILT = 0.4; // vertical squash -> inclined disc
const PLANE = -0.2; // rotation of the whole disc plane (radians)
const ROT_SPEED = 0.00006; // rad per ms, continuous orbit
const REGROUP_MS = 2400; // time for particles to fly home
const CORE_COLORS = ['#ffd98e', '#ffe9c4', '#ffc46b'];
const ARM_COLORS = [
  '#ffffff',
  '#f0ede6',
  '#9db8ff',
  '#c9d8ff',
  '#ffd98e',
  '#ffe9c4',
];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const gauss = () => (Math.random() + Math.random() + Math.random()) / 3 - 0.5;
const easeInOutCubic = (x) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

function hexToRgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

/** Pre-rendered glow sprite so thousands of particles stay cheap to draw. */
function makeSprite(color) {
  const s = 64;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  // harder centre + faster falloff -> crisp bright dots, not washed-out blur
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.3, hexToRgba(color, 0.85));
  grad.addColorStop(0.62, hexToRgba(color, 0.16));
  grad.addColorStop(1, hexToRgba(color, 0));
  g.fillStyle = grad;
  g.fillRect(0, 0, s, s);
  return c;
}

/**
 * Particle spiral galaxy for the hero section.
 *
 * - Rotates continuously like an orbit, at all times.
 * - Click on the galaxy -> bursts into atomic debris; particles near the
 *   click point are blasted the farthest. Clicking again while exploded
 *   pushes the particles around that spot even farther.
 * - Scrolling pulls the debris back together into the rotating galaxy.
 */
export default function SpiralGalaxy() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let { width, height } = fitCanvas(canvas);

    const COUNT = isTouchDevice() ? 4400 : 9800;
    const sprites = new Map(
      [...CORE_COLORS, ...ARM_COLORS].map((c) => [c, makeSprite(c)])
    );

    let cx = width / 2;
    let cy = height / 2;
    let Rmax = Math.min(width, height) * 0.55;
    const cosP = Math.cos(PLANE);
    const sinP = Math.sin(PLANE);

    // --- build particles (polar "home" coords + render props) ---
    const makeParticle = () => {
      const kind = Math.random();
      let r, a0, size, color, baseAlpha;
      let sparkleStar = false;

      if (kind < 0.08) {
        // compact warm-gold core — bright but small, never a white blob
        r = Math.pow(Math.random(), 1.6) * Rmax * 0.1;
        a0 = Math.random() * Math.PI * 2;
        size = 0.5 + Math.random() * 1.1;
        color = pick(CORE_COLORS);
        baseAlpha = 0.4 + Math.random() * 0.4;
      } else if (kind < 0.12) {
        // barely-there haze — gaps between windings stay pitch dark
        const frac = Math.pow(Math.random(), 0.55);
        r = frac * Rmax;
        a0 = Math.random() * Math.PI * 2;
        size = 0.22 + Math.random() * 0.45;
        color = pick(ARM_COLORS);
        baseAlpha = 0.03 + Math.random() * 0.07;
      } else {
        // logarithmic arms: hair-thin where they leave the core, widening
        // steadily toward the tail (độ rộng bé -> lớn về phía đuôi)
        const t = Math.pow(Math.random(), 0.85); // 0..1 along the arm
        const r0 = Rmax * RMIN * Math.exp(Math.log(1 / RMIN) * t);
        const armW = Rmax * (0.005 + t * 0.085); // strong thin->wide taper
        r = Math.max(2, r0 + gauss() * armW * 2);
        const arm = Math.floor(Math.random() * ARMS);
        a0 =
          arm * ((Math.PI * 2) / ARMS) +
          t * WRAP +
          gauss() * 0.06;
        const roll = Math.random();
        if (roll < 0.03) {
          // occasional soft bokeh dot for depth
          size = 1.2 + Math.random() * 0.9;
          baseAlpha = 0.08 + Math.random() * 0.12;
        } else if (roll < 0.09) {
          // a few bright stars with a subtle cross glint
          size = 0.6 + Math.random() * 0.5;
          baseAlpha = 0.5 + Math.random() * 0.32;
          sparkleStar = true;
        } else {
          // small fine dust — the body of each strand
          size = 0.2 + Math.random() * 0.55;
          baseAlpha = (0.36 + Math.random() * 0.48) * (1 - t * 0.15);
        }
        color = pick(ARM_COLORS);
      }

      return {
        r,
        a0,
        size,
        sprite: sprites.get(color),
        colorHex: color,
        sparkleStar,
        baseAlpha,
        twSpeed: 0.0006 + Math.random() * 0.0018,
        twPhase: Math.random() * Math.PI * 2,
        // scatter state
        px: 0,
        py: 0,
        vx: 0,
        vy: 0,
        rx: 0, // scattered rest position (anchor while exploded)
        ry: 0,
        sx: 0,
        sy: 0,
        delay: 0,
        // gentle floating wobble while scattered
        wobA: 2 + Math.random() * 4,
        wobS: 0.0004 + Math.random() * 0.001,
        wobP: Math.random() * Math.PI * 2,
      };
    };

    let particles = Array.from({ length: COUNT }, makeParticle);

    // world-space home position on the rotating, tilted disc
    const homePos = (p, rot) => {
      const a = p.a0 + rot;
      const lx = Math.cos(a) * p.r;
      const ly = Math.sin(a) * p.r * TILT;
      return [cx + lx * cosP - ly * sinP, cy + lx * sinP + ly * cosP];
    };

    // --- state machine: idle -> burst -> regroup -> idle ---
    let mode = 'idle';
    let modeStart = 0;

    // cursor tracking for the magnetic repulsion while scattered
    const REPEL_R = 120;
    let mouseX = -9999;
    let mouseY = -9999;
    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };
    const onMouseLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
    };

    // impulse away from (mx,my); particles close to the point fly farthest
    const impulse = (p, x, y, mx, my, strength) => {
      const dx = x - mx;
      const dy = y - my;
      const dist = Math.hypot(dx, dy) || 1;
      const falloff = Math.max(0.1, 1 - dist / (Rmax * 1.5));
      const sp = (1 + Math.random() * 3) + falloff * strength;
      const jitter = 0.5;
      p.vx += (dx / dist) * sp + (Math.random() - 0.5) * jitter;
      p.vy += (dy / dist) * sp + (Math.random() - 0.5) * jitter;
    };

    const explode = (now, mx, my) => {
      mode = 'burst';
      modeStart = now;
      const rot = now * ROT_SPEED;
      const margin = 24;
      for (const p of particles) {
        const [hx, hy] = homePos(p, rot);
        p.px = hx;
        p.py = hy;
        p.vx = 0;
        p.vy = 0;

        // bounded scatter: pushed away from the click point but the rest
        // position always stays on screen so no particle disappears
        const dx = hx - mx;
        const dy = hy - my;
        const dist = Math.hypot(dx, dy) || 1;
        const falloff = Math.max(0, 1 - dist / (Rmax * 1.6));
        const push =
          40 + Math.random() * 90 + falloff * Rmax * 0.55;
        const ang =
          Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.7;
        p.rx = Math.min(
          width - margin,
          Math.max(margin, hx + Math.cos(ang) * push)
        );
        p.ry = Math.min(
          height - margin,
          Math.max(margin, hy + Math.sin(ang) * push)
        );

        // small pop so the scatter feels explosive, spring does the rest
        impulse(p, hx, hy, mx, my, 6);
      }
    };

    const onClick = (e) => {
      // ignore clicks on real UI controls (nav links, bg switcher...)
      if (e.target.closest('a, button')) return;

      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      if (mode === 'idle') {
        // rough inclined-ellipse hit test — only explode when clicking the galaxy
        const dx = mx - cx;
        const dy = my - cy;
        if (Math.hypot(dx, dy / TILT) > Rmax * 1.15) return;
        explode(performance.now(), mx, my);
      } else if (mode === 'burst') {
        // a new mini-explosion: shift the rest anchors of nearby debris
        // away from the click point — bounded so nothing leaves the screen
        const margin = 24;
        for (const p of particles) {
          const dx = p.px - mx;
          const dy = p.py - my;
          const dist = Math.hypot(dx, dy) || 1;
          const falloff = Math.max(0, 1 - dist / (Rmax * 1.2));
          if (falloff <= 0.02) continue; // far debris stays put

          const push =
            (30 + Math.random() * 60 + Rmax * 0.35) * falloff;
          const ang = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.6;
          p.rx = Math.min(
            width - margin,
            Math.max(margin, p.rx + Math.cos(ang) * push)
          );
          p.ry = Math.min(
            height - margin,
            Math.max(margin, p.ry + Math.sin(ang) * push)
          );

          // small pop so the shove feels like a blast
          impulse(p, p.px, p.py, mx, my, 5 * falloff);
        }
      }
    };

    // scrolling gathers the debris back into the galaxy
    const regroup = () => {
      if (mode !== 'burst') return;
      mode = 'regroup';
      modeStart = performance.now();
      for (const p of particles) {
        p.sx = p.px;
        p.sy = p.py;
        p.delay = Math.random() * 500;
      }
    };
    const onWheel = () => regroup();
    const onTouchMove = () => regroup();

    const onResize = () => {
      ({ width, height } = fitCanvas(canvas));
      cx = width / 2;
      cy = height / 2;
      Rmax = Math.min(width, height) * 0.55;
      particles = Array.from({ length: COUNT }, makeParticle);
      mode = 'idle';
      if (prefersReducedMotion()) renderStatic();
    };

    const drawParticle = (p, x, y, t, shrink) => {
      const tw = 0.75 + 0.25 * Math.sin(t * p.twSpeed + p.twPhase);
      const alpha = p.baseAlpha * tw;
      const s = p.size * 5 * (shrink ? 0.6 : 1);
      ctx.globalAlpha = alpha;
      ctx.drawImage(p.sprite, x - s / 2, y - s / 2, s, s);
      // subtle cross glint on the few bright stars
      if (p.sparkleStar && !shrink) {
        drawSparkle(ctx, x, y, s * 0.85, alpha * 0.45, p.colorHex);
      }
    };

    // small soft golden halo behind the core (fades out while exploded);
    // kept compact so the centre never blows out to a white blob
    const coreGlow = makeSprite('#ffd98e');
    let glowLevel = 1;
    const drawCoreGlow = (t) => {
      const target = mode === 'burst' ? 0 : 1;
      glowLevel += (target - glowLevel) * 0.04;
      if (glowLevel < 0.02) return;
      const pulse = 0.2 + 0.04 * Math.sin(t * 0.0005);
      const s = Rmax * 0.38;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(PLANE);
      ctx.scale(1, TILT);
      ctx.globalAlpha = pulse * glowLevel;
      ctx.drawImage(coreGlow, -s / 2, -s / 2, s, s);
      ctx.restore();
    };

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';
      drawCoreGlow(0);
      for (const p of particles) {
        const [hx, hy] = homePos(p, 0);
        drawParticle(p, hx, hy, 0, false);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    window.addEventListener('resize', onResize);

    if (prefersReducedMotion()) {
      renderStatic();
      return () => window.removeEventListener('resize', onResize);
    }

    window.addEventListener('click', onClick);
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);

    const stop = startLoop((t) => {
      const rot = t * ROT_SPEED; // rotation never pauses

      if (mode === 'regroup' && t - modeStart > REGROUP_MS + 600) {
        mode = 'idle';
      }

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';
      drawCoreGlow(t);

      for (const p of particles) {
        const [hx, hy] = homePos(p, rot);
        let x, y;

        if (mode === 'burst') {
          // floating debris: spring toward its scattered rest position
          // (with a gentle wobble) so it always eases back into view
          const wob = Math.sin(t * p.wobS + p.wobP) * p.wobA;
          p.vx += (p.rx + wob - p.px) * 0.015;
          p.vy += (p.ry + wob * 0.6 - p.py) * 0.015;

          // magnetic repulsion: cursor pushes nearby particles outward,
          // the spring pulls them smoothly back -> soft energy ripple
          const dxm = p.px - mouseX;
          const dym = p.py - mouseY;
          const dm = Math.hypot(dxm, dym);
          if (dm < REPEL_R && dm > 0.001) {
            const f = (1 - dm / REPEL_R) * 1.3;
            p.vx += (dxm / dm) * f;
            p.vy += (dym / dm) * f;
          }

          p.vx *= 0.9;
          p.vy *= 0.9;
          p.px += p.vx;
          p.py += p.vy;
          x = p.px;
          y = p.py;
        } else if (mode === 'regroup') {
          // fly back to the *rotating* home position
          const prog = Math.min(
            1,
            Math.max(0, (t - modeStart - p.delay) / REGROUP_MS)
          );
          const e = easeInOutCubic(prog);
          x = p.sx + (hx - p.sx) * e;
          y = p.sy + (hy - p.sy) * e;
          p.px = x;
          p.py = y;
        } else {
          x = hx;
          y = hy;
        }

        drawParticle(p, x, y, t, mode === 'burst');
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    });

    return () => {
      stop();
      window.removeEventListener('click', onClick);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('mousemove', onMouseMove);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}
