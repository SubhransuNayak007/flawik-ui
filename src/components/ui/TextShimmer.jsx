import React from 'react';

/**
 * TextShimmer — subtle moving sheen sweeping across monochrome headline text.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function TextShimmer({ children = 'Thinking quietly…', className = '' }) {
  return (
    <>
      <style>{`
        @keyframes flawik-text-shimmer {
          0% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .flawik-shimmer-text {
          background-image: linear-gradient(90deg, var(--text-subtle) 0%, var(--text-subtle) 35%, var(--text-primary) 50%, var(--text-subtle) 65%, var(--text-subtle) 100%);
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: flawik-text-shimmer 2.2s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .flawik-shimmer-text { animation: none; color: var(--text-primary); }
        }
      `}</style>
      <span className={`flawik-shimmer-text inline-block ${className}`}>{children}</span>
    </>
  );
}
