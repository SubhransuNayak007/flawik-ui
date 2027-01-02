import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * AcMovingBorder — Pill button with a luminous highlight dot racing smoothly
 * along its rounded SVG perimeter path.
 */
export default function AcMovingBorder({
  children = 'Inspect Mochi',
  durationMs = 2600,
  onClick,
  className = '',
}) {
  const pathRef = useRef(null);
  const [dot, setDot] = useState({ x: 16, y: 1 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = pathRef.current;
    if (!el || reduceMotion) return undefined;
    let rafId = 0;
    const start = performance.now();

    const tick = (now) => {
      const length = el.getTotalLength();
      if (length > 0) {
        const progress = ((now - start) % durationMs) / durationMs;
        const pt = el.getPointAtLength(progress * length);
        setDot({ x: pt.x, y: pt.y });
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [durationMs, reduceMotion]);

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative inline-flex items-center justify-center rounded-full p-[1.5px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 180 44"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        <rect
          ref={pathRef}
          x="1"
          y="1"
          width="178"
          height="42"
          rx="21"
          ry="21"
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="1"
        />
        {!reduceMotion && (
          <circle
            cx={dot.x}
            cy={dot.y}
            r="4.5"
            fill="var(--component-accent,#007aff)"
          />
        )}
      </svg>

      <span className="relative z-10 rounded-full bg-[var(--surface)] px-6 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)]">
        {children}
      </span>
    </button>
  );
}
