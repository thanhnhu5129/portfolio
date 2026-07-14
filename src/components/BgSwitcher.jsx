import { useEffect, useState } from 'react';

const THEMES = 4;

/**
 * Fixed corner button that cycles through the galaxy background themes.
 * The active theme index is stamped on <body data-bg="..."> and persisted.
 */
export default function BgSwitcher() {
  const [idx, setIdx] = useState(() => {
    const saved = Number(localStorage.getItem('bgTheme'));
    return Number.isInteger(saved) && saved >= 0 && saved < THEMES ? saved : 0;
  });

  useEffect(() => {
    document.body.dataset.bg = String(idx);
    localStorage.setItem('bgTheme', String(idx));
  }, [idx]);

  return (
    <button
      type="button"
      className="bg-switcher"
      onClick={() => setIdx((i) => (i + 1) % THEMES)}
      aria-label="Đổi background galaxy"
      title="Đổi background"
    >
      ✦ <span>{idx + 1}/{THEMES}</span>
    </button>
  );
}
