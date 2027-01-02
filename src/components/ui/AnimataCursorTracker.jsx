import React, { useCallback, useEffect, useRef } from 'react';

function useMousePosition(ref, callback) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const handleMouseMove = (event) => {
      const rect = el.getBoundingClientRect();
      callback({ x: event.clientX - rect.left, y: event.clientY - rect.top });
    };
    el.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => el.removeEventListener('mousemove', handleMouseMove);
  }, [ref, callback]);
}

/**
 * AnimataCursorTracker — container that hides the native cursor and unfurls a tracking pill label.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataCursorTracker({
  title = 'Explore the Feline Archive',
  description = 'Move your pointer over this card to reveal the floating reading pill.',
  pillText = 'Read more',
}) {
  const divRef = useRef(null);
  const infoRef = useRef(null);

  const update = useCallback(({ x, y }) => {
    const offsetX = (infoRef.current?.offsetWidth || 0) / 2;
    const offsetY = (infoRef.current?.offsetHeight || 0) / 2;
    infoRef.current?.style.setProperty('--x', `${x - offsetX}px`);
    infoRef.current?.style.setProperty('--y', `${y - offsetY}px`);
  }, []);

  useMousePosition(divRef, update);

  return (
    <div
      ref={divRef}
      className="group/cursor relative w-72 cursor-none overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text-primary)] shadow-sm"
    >
      <style>{`
        .animata-cursor-pill {
          clip-path: inset(0 calc(50% - 1rem) round 999px);
          transform: scale(0);
          transition: none;
        }
        .animata-cursor-label {
          opacity: 0;
          transition: none;
        }
        .group\\/cursor:hover .animata-cursor-pill {
          clip-path: inset(0 0 round 999px);
          transform: scale(1);
          transition:
            transform 320ms cubic-bezier(0.34, 1.56, 0.64, 1),
            clip-path 420ms cubic-bezier(0.22, 1, 0.36, 1) 140ms;
        }
        .group\\/cursor:hover .animata-cursor-label {
          opacity: 1;
          transition: opacity 240ms ease-out 260ms;
        }
        @media (prefers-reduced-motion: reduce) {
          .animata-cursor-pill,
          .animata-cursor-label,
          .group\\/cursor:hover .animata-cursor-pill,
          .group\\/cursor:hover .animata-cursor-label {
            transition-duration: 0.01ms;
            transition-delay: 0ms;
          }
        }
      `}</style>

      <h3 className="mb-2 text-lg font-semibold leading-tight">{title}</h3>
      <div className="mb-4 text-sm text-[var(--text-secondary)]">{description}</div>

      <div
        ref={infoRef}
        style={{ transform: 'translate(var(--x, 0px), var(--y, 0px))' }}
        className="pointer-events-none absolute left-0 top-0 z-50"
      >
        <div className="animata-cursor-pill whitespace-nowrap rounded-full bg-[var(--component-accent-fill)] px-3 py-1.5 text-xs font-semibold text-[var(--text-inverse)] shadow-md">
          <span className="animata-cursor-label">{pillText}</span>
        </div>
      </div>
    </div>
  );
}
