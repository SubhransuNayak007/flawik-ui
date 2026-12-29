import React from 'react';

/**
 * GlowEffect — calm breathing ambient monochrome + blue radial halo sitting
 * behind a card surface. Adapted from ibelick/motion-primitives (MIT).
 */
export default function GlowEffect({ children, className = '' }) {
  return (
    <>
      <style>{`
        @keyframes flawik-glow-breathe {
          0%, 100% { opacity: 0.45; transform: scale(0.98); }
          50% { opacity: 0.85; transform: scale(1.03); }
        }
        .flawik-glow-halo {
          animation: flawik-glow-breathe 4.5s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .flawik-glow-halo { animation: none; opacity: 0.45; }
        }
      `}</style>
      <div className={`relative ${className}`}>
        <span
          aria-hidden="true"
          className="flawik-glow-halo pointer-events-none absolute -inset-3 rounded-[34px] blur-2xl"
          style={{
            background:
              'radial-gradient(circle at 30% 40%, color-mix(in srgb, var(--component-accent,#007aff) 55%, transparent), transparent 60%), radial-gradient(circle at 75% 70%, color-mix(in srgb, var(--text-primary) 22%, transparent), transparent 65%)',
          }}
        />
        <div className="relative z-10 rounded-[26px] border border-[var(--border-strong)] bg-[var(--surface)] p-6">
          {children}
        </div>
      </div>
    </>
  );
}
