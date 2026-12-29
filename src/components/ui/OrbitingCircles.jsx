import React from 'react';

/**
 * OrbitingCircles — concentric dashed orbital rings with smoothly revolving
 * icon nodes. Adapted from magicuidesign/magicui (MIT).
 */
export default function OrbitingCircles({
  center,
  inner = [],
  outer = [],
  className = '',
}) {
  return (
    <>
      <style>{`
        @keyframes flawik-orbit {
          from { transform: rotate(var(--start, 0deg)) translateX(var(--r, 70px)) rotate(calc(-1 * var(--start, 0deg))); }
          to   { transform: rotate(calc(var(--start, 0deg) + 360deg)) translateX(var(--r, 70px)) rotate(calc(-1 * var(--start, 0deg) - 360deg))); }
        }
        .flawik-orbit-item {
          animation: flawik-orbit var(--dur, 14s) linear infinite;
        }
        .flawik-orbit-rev {
          animation-direction: reverse;
        }
        @media (prefers-reduced-motion: reduce) {
          .flawik-orbit-item { animation: none; transform: rotate(var(--start, 0deg)) translateX(var(--r, 70px)) rotate(calc(-1 * var(--start, 0deg))); }
        }
      `}</style>
      <div className={`relative grid h-[290px] w-[290px] place-items-center ${className}`}>
        <span aria-hidden="true" className="absolute h-[144px] w-[144px] rounded-full border border-dashed border-[var(--border-strong)]" />
        <span aria-hidden="true" className="absolute h-[256px] w-[256px] rounded-full border border-dashed border-[var(--border)]" />
        <div className="relative z-10 grid h-14 w-14 place-items-center rounded-full border border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white shadow-lg">
          {center}
        </div>
        {inner.map((node, i) => (
          <div
            key={`in-${i}`}
            style={{ '--start': `${(360 / inner.length) * i}deg`, '--r': '72px', '--dur': '12s' }}
            className="flawik-orbit-item absolute grid h-9 w-9 place-items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] shadow-md"
          >
            {node}
          </div>
        ))}
        {outer.map((node, i) => (
          <div
            key={`out-${i}`}
            style={{ '--start': `${(360 / outer.length) * i}deg`, '--r': '128px', '--dur': '20s' }}
            className="flawik-orbit-item flawik-orbit-rev absolute grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] bg-[var(--elevated)] text-[var(--text-primary)] shadow-md"
          >
            {node}
          </div>
        ))}
      </div>
    </>
  );
}
