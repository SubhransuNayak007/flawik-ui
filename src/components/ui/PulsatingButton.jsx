import React from 'react';

/**
 * PulsatingButton — calm call-to-action button emitting a soft breathing
 * accent halo ring. Adapted from magicuidesign/magicui (MIT).
 */
export default function PulsatingButton({ children = 'Adopt a cat', onClick, className = '' }) {
  return (
    <>
      <style>{`
        @keyframes flawik-pulse-btn {
          0%, 100% { transform: scale(1); opacity: 0.55; }
          50% { transform: scale(1.16); opacity: 0; }
        }
        .flawik-pulse-halo {
          animation: flawik-pulse-btn 2.2s ease-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .flawik-pulse-halo { animation: none; opacity: 0; }
        }
      `}</style>
      <div className="relative inline-flex">
        <span
          aria-hidden="true"
          className="flawik-pulse-halo pointer-events-none absolute inset-0 rounded-full bg-[var(--component-accent,#007aff)]"
        />
        <button
          type="button"
          onClick={onClick}
          className={`relative z-10 cursor-pointer rounded-full bg-[var(--component-accent-fill,#0071eb)] px-6 py-3 text-[14px] font-semibold text-white shadow-md transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${className}`}
        >
          {children}
        </button>
      </div>
    </>
  );
}
