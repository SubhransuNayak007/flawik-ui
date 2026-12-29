import React, { useMemo } from 'react';

/**
 * Meteors — diagonal monochrome shooting streaks crossing a dark or light
 * surface backdrop. Adapted from magicuidesign/magicui (MIT).
 */
export default function Meteors({ count = 14, className = '' }) {
  const streaks = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${((i * 37) % 100)}%`,
        top: `${((i * 23) % 60) - 20}%`,
        delay: `${(i * 0.43) % 4}s`,
        duration: `${2.2 + ((i * 19) % 24) / 10}s`,
      })),
    [count]
  );

  return (
    <>
      <style>{`
        @keyframes flawik-meteor {
          0% { transform: rotate(215deg) translateX(0); opacity: 1; }
          70% { opacity: 1; }
          100% { transform: rotate(215deg) translateX(-420px); opacity: 0; }
        }
        .flawik-meteor {
          animation: flawik-meteor var(--m-dur, 3s) linear infinite;
          animation-delay: var(--m-delay, 0s);
        }
        @media (prefers-reduced-motion: reduce) {
          .flawik-meteor { animation: none; opacity: 0.35; }
        }
      `}</style>
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
        {streaks.map((s) => (
          <span
            key={s.id}
            style={{ left: s.left, top: s.top, '--m-dur': s.duration, '--m-delay': s.delay }}
            className="flawik-meteor absolute h-px w-20 bg-gradient-to-r from-[var(--component-accent,#007aff)] via-[var(--text-primary)] to-transparent"
          />
        ))}
      </div>
    </>
  );
}
