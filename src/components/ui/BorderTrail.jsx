import React from 'react';

/**
 * BorderTrail — animated blue accent beam gliding smoothly along a card's
 * rounded perimeter. Adapted from ibelick/motion-primitives & magicui (MIT).
 */
export default function BorderTrail({ children, duration = 4, className = '' }) {
  return (
    <>
      <style>{`
        @keyframes flawik-border-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .flawik-border-trail {
          animation: flawik-border-spin var(--bt-dur, 4s) linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .flawik-border-trail { animation: none; }
        }
      `}</style>
      <div
        style={{ '--bt-dur': `${duration}s` }}
        className={`relative overflow-hidden rounded-[26px] p-[1.5px] bg-[var(--border)] ${className}`}
      >
        <span
          aria-hidden="true"
          className="flawik-border-trail pointer-events-none absolute -inset-[100%]"
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0deg, transparent 290deg, var(--component-accent,#007aff) 335deg, transparent 360deg)',
          }}
        />
        <div className="relative z-10 h-full w-full rounded-[24.5px] bg-[var(--surface)] p-6">
          {children}
        </div>
      </div>
    </>
  );
}
