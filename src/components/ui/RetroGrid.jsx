import React from 'react';

/**
 * RetroGrid — classic perspective scrolling horizon grid rendered cleanly in
 * pure CSS monochrome lines. Adapted from magicuidesign/magicui (MIT).
 */
export default function RetroGrid({ angle = 65, className = '' }) {
  return (
    <>
      <style>{`
        @keyframes flawik-retro-grid {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0%); }
        }
        .flawik-retro-plane {
          animation: flawik-retro-grid 12s linear infinite;
          background-image:
            linear-gradient(to right, var(--border-strong) 1px, transparent 0),
            linear-gradient(to bottom, var(--border-strong) 1px, transparent 0);
          background-size: 48px 48px;
        }
        @media (prefers-reduced-motion: reduce) {
          .flawik-retro-plane { animation: none; }
        }
      `}</style>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden [perspective:220px] ${className}`}
      >
        <div className="absolute inset-0" style={{ transform: `rotateX(${angle}deg)` }}>
          <div className="flawik-retro-plane absolute inset-0 -ml-[50%] h-[300vh] w-[200vw] origin-[100%_0_0]" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)] via-transparent to-[var(--surface)]" />
      </div>
    </>
  );
}
