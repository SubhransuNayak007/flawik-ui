import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const dots = Array.from({ length: 37 }, (_, i) => ({
  x: (i % 7) - 3,
  y: Math.floor(i / 7) - 2.5,
})).filter(({ x, y }) => x * x + y * y < 10);

const cn = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothFilamentTimer — dot-matrix glowing filament sweep paired with a
 * tabular-numeral elapsed timer.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFilamentTimer({
  className = '',
  running = true,
  startAt = 0,
}) {
  const reduced = Boolean(useReducedMotion());
  const [elapsed, setElapsed] = useState(startAt);
  const elapsedRef = useRef(startAt * 1000);
  const lamps = useRef(null);

  useEffect(() => {
    if (!running) return undefined;
    const start = performance.now() - elapsedRef.current;
    let previous = -1;
    let frame = 0;

    const animate = (now) => {
      const ms = now - start;
      elapsedRef.current = ms;
      const second = Math.floor(ms / 1000);
      if (second !== previous) {
        setElapsed(second);
        previous = second;
      }
      const phase = (ms % 1000) / 1000;
      if (!reduced && lamps.current) {
        for (const [index, dot] of dots.entries()) {
          const trail = phase * 14 - dot.x - 4 - dot.y * 0.36;
          const light = 0.16 + 0.84 * Math.exp(-trail * trail * 0.21);
          lamps.current.children[index]?.setAttribute('opacity', String(light));
        }
      }
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [running, reduced]);

  return (
    <div
      className={cn(
        'inline-flex h-14 items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-[var(--text-primary)] shadow-md',
        className,
      )}
    >
      <svg
        aria-hidden="true"
        className="size-8 overflow-visible text-[var(--component-accent,#007aff)]"
        viewBox="0 0 40 40"
      >
        <g ref={lamps}>
          {dots.map(({ x, y }) => (
            <circle
              cx={20 + x * 4.4}
              cy={20 + y * 4.4}
              fill="currentColor"
              key={`${x}:${y}`}
              opacity={0.68}
              r="1.32"
            />
          ))}
        </g>
      </svg>
      <time className="text-xl font-semibold tracking-tight tabular-nums" dateTime={`PT${elapsed}S`}>
        {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, '0')}
      </time>
    </div>
  );
}
