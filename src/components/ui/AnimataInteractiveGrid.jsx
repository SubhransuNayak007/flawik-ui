import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

function useGridLayout() {
  const containerRef = useRef(null);
  const [layout, setLayout] = useState({ vertical: 0, horizontal: 0 });

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const updateLayout = () => {
      setLayout({
        vertical: container.clientHeight,
        horizontal: container.clientWidth,
      });
    };
    updateLayout();
    const observer = new ResizeObserver(updateLayout);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return { layout, containerRef };
}

function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function plotSquares(width, height, size, { spacing = 2.5, seed = 7 } = {}) {
  const margin = size;
  const columns = Math.floor((width - margin * 2) / size);
  const rows = Math.floor((height - margin * 2) / size);
  if (columns <= 0 || rows <= 0) return [];

  const random = seededRandom(seed);
  const order = Array.from({ length: columns * rows }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }

  const kept = [];
  const reach = Math.ceil(spacing);
  const grid = new Map();
  for (const cell of order) {
    const column = cell % columns;
    const row = Math.floor(cell / columns);
    let clear = true;
    for (let dy = -reach; dy <= reach && clear; dy++) {
      for (let dx = -reach; dx <= reach; dx++) {
        if (Math.hypot(dx, dy) < spacing && grid.has((row + dy) * columns + column + dx)) {
          clear = false;
          break;
        }
      }
    }
    if (!clear) continue;
    grid.set(row * columns + column, true);
    kept.push({ column, row });
  }

  return kept
    .sort((a, b) => a.row - b.row || a.column - b.column)
    .map(({ column, row }) => ({ x: margin + column * size, y: margin + row * size }));
}

const SIZE = 24;
const BOX_CLASS =
  'group/cell absolute h-6 w-6 rounded-md border border-[var(--border)] bg-transparent p-px focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]';

function GridOverlay() {
  const {
    layout: { vertical, horizontal },
    containerRef,
  } = useGridLayout();
  const prefersReduced = useReducedMotion();
  const squares = useMemo(() => plotSquares(horizontal, vertical, SIZE), [horizontal, vertical]);
  const [pulse, setPulse] = useState(null);

  const cells = useMemo(() => {
    return squares.map(({ x: xPos, y }) => {
      const origin = pulse?.x === xPos && pulse.y === y;
      const distance = pulse ? Math.hypot(xPos - pulse.x, y - pulse.y) : 0;
      return (
        <button
          type="button"
          aria-label="Send a ripple from this square"
          aria-pressed={origin}
          key={`${xPos}-${y}`}
          style={{ transform: `translate(${xPos}px, ${y}px)` }}
          onClick={() => setPulse({ x: xPos, y, id: (pulse?.id ?? 0) + 1 })}
          className={BOX_CLASS}
        >
          <div
            key={pulse && !origin ? pulse.id : undefined}
            style={
              pulse && !origin && !prefersReduced
                ? { animationDelay: `${Math.round(distance * 1.6)}ms` }
                : undefined
            }
            className={cn(
              'h-full w-full scale-90 rounded-sm bg-[var(--border-strong)]/40 opacity-0 transition-[opacity,transform] duration-300 group-hover/cell:scale-100 group-hover/cell:opacity-100',
              origin && 'scale-100 bg-[var(--component-accent)]/75 opacity-100',
              pulse &&
                !origin &&
                !prefersReduced &&
                'animata-interactive-grid-ripple bg-[var(--component-accent)]/45',
            )}
          />
        </button>
      );
    });
  }, [squares, pulse, prefersReduced]);

  return (
    <div
      ref={containerRef}
      className={cn('absolute inset-0 h-full max-h-96 w-full', {
        'top-1/4': vertical > 96 * 4,
      })}
    >
      {cells}
    </div>
  );
}

/**
 * AnimataInteractiveGrid — Poisson-spaced interactive square field with radial click ripples.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataInteractiveGrid({ children, className, contentClassName }) {
  return (
    <div
      className={cn(
        'relative h-full w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--sunken)]',
        className,
      )}
    >
      <style>{`
        .animata-interactive-grid-ripple {
          animation: animata-interactive-grid-ripple 900ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
        }
        @keyframes animata-interactive-grid-ripple {
          0% { opacity: 0; transform: scale(0.9); }
          25% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(0.9); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animata-interactive-grid-ripple { animation: none; }
        }
      `}</style>
      <GridOverlay />
      <div
        className={cn(
          'pointer-events-none relative flex h-full items-center justify-center [&_:is(a,button,input,select,textarea,label)]:pointer-events-auto',
          contentClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
