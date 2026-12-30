import React, { useEffect, useRef, useState } from 'react';

/**
 * MagicNumberTicker — smoothly eased numeric ticker counting toward
 * selectable targets with tabular numerals.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicNumberTicker({ className = '' }) {
  const [target, setTarget] = useState(533);
  const [display, setDisplay] = useState(533);
  const valueRef = useRef(533);

  useEffect(() => {
    const start = valueRef.current;
    const diff = target - start;
    if (diff === 0) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      valueRef.current = target;
      const t = setTimeout(() => setDisplay(target), 0);
      return () => clearTimeout(t);
    }

    const t0 = performance.now();
    const dur = 680;
    let raf = 0;

    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const next = Math.round(start + diff * eased);
      valueRef.current = next;
      setDisplay(next);
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return (
    <div className={`flex flex-col items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-8 py-6 ${className}`}>
      <div className="text-center">
        <p className="text-[48px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[var(--text-primary)]">
          {display.toLocaleString()}
        </p>
        <p className="mt-1.5 text-[12px] text-[var(--text-secondary)]">React elements cataloged</p>
      </div>
      <div className="flex flex-wrap justify-center gap-1.5">
        {[128, 533, 1969, 3677].map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={target === n}
            onClick={() => setTarget(n)}
            className={`cursor-pointer rounded-full px-3 py-1 text-[11.5px] font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              target === n ? 'bg-[var(--component-accent-fill,#0071eb)] text-white' : 'bg-[var(--sunken)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {n.toLocaleString()}
          </button>
        ))}
      </div>
    </div>
  );
}
