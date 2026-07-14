import { useEffect, useState } from 'react';

/**
 * Progress-bar preloader: counts 0 -> 100 then fades out.
 * Skipped on repeat visits within the same session.
 */
export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(
    () => sessionStorage.getItem('preloaderShown') === '1'
  );

  useEffect(() => {
    if (done) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      sessionStorage.setItem('preloaderShown', '1');
      setDone(true);
      return;
    }

    let value = 0;
    const interval = setInterval(() => {
      value = Math.min(100, value + 2 + Math.random() * 6);
      setProgress(Math.floor(value));
      if (value >= 100) {
        clearInterval(interval);
        setFading(true);
        setTimeout(() => {
          sessionStorage.setItem('preloaderShown', '1');
          setDone(true);
        }, 700);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [done]);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '24px',
        background: 'var(--bg)',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.7s ease',
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '13px',
          letterSpacing: '0.2em',
          color: 'var(--ink)',
          opacity: 0.7,
        }}
      >
        {progress}%
      </div>

      <div
        style={{
          width: 'min(240px, 50vw)',
          height: '1px',
          background: 'var(--line)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transformOrigin: 'left',
            transform: `scaleX(${progress / 100})`,
            background: 'var(--star)',
            transition: 'transform 0.15s ease-out',
          }}
        />
      </div>
    </div>
  );
}
