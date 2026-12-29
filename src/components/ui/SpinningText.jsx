import React from 'react';

/**
 * SpinningText — circular rotating text seal for badges and library stamps.
 * Adapted from ibelick/motion-primitives & magicuidesign/magicui (MIT).
 */
export default function SpinningText({
  text = 'FLAWIK LIBRARY • CAT APPROVED • ',
  radius = 68,
  duration = 16,
  className = '',
}) {
  const letters = String(text).split('');
  const size = radius * 2 + 40;

  return (
    <>
      <style>{`
        @keyframes flawik-spin-ring {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .flawik-spin-ring {
          animation: flawik-spin-ring var(--spin-dur, 16s) linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .flawik-spin-ring { animation: none; }
        }
      `}</style>
      <div
        className={`relative grid place-items-center select-none ${className}`}
        style={{ width: size, height: size, '--spin-dur': `${duration}s` }}
        aria-label={text}
      >
        <div className="flawik-spin-ring relative h-full w-full">
          {letters.map((ch, i) => {
            const angle = (360 / letters.length) * i;
            return (
              <span
                key={i}
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 text-[12px] font-semibold text-[var(--text-primary)]"
                style={{
                  transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${radius}px)`,
                }}
              >
                {ch}
              </span>
            );
          })}
        </div>
        <span className="absolute h-3 w-3 rounded-full bg-[var(--component-accent,#007aff)]" />
      </div>
    </>
  );
}
