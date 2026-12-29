import React from 'react';

/**
 * RippleField — concentric expanding pulse rings radiating calmly from center.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function RippleField({ rings = 6, className = '' }) {
  return (
    <>
      <style>{`
        @keyframes flawik-ripple-ring {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(0.92); }
        }
        .flawik-ripple-ring {
          animation: flawik-ripple-ring 3.6s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .flawik-ripple-ring { animation: none; }
        }
      `}</style>
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
        {Array.from({ length: rings }, (_, i) => {
          const size = 90 + i * 54;
          const opacity = Math.max(0.06, 0.36 - i * 0.05);
          return (
            <span
              key={i}
              style={{
                width: size,
                height: size,
                opacity,
                animationDelay: `${i * 0.14}s`,
              }}
              className={`flawik-ripple-ring absolute left-1/2 top-1/2 rounded-full border ${
                i === 0 ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent,#007aff)]/10' : 'border-[var(--text-primary)]'
              }`}
            />
          );
        })}
      </div>
    </>
  );
}
