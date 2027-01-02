import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const SPRING = { type: 'spring', stiffness: 320, damping: 32 };
const cn = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothFoldTunnel — 3D-perspective horizontal image tunnel with drag,
 * button, and keyboard navigation.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFoldTunnel({
  items = [],
  label = 'Image tunnel',
  className = '',
  ...props
}) {
  const reduced = Boolean(useReducedMotion());
  const [active, setActive] = useState(0);
  const count = items.length;

  const step = (dir) => {
    if (!count) return;
    setActive((prev) => (prev + dir + count) % count);
  };

  return (
    <section
      {...props}
      aria-label={label}
      className={cn('relative flex w-full max-w-[420px] flex-col items-center gap-3', className)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          step(-1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          step(1);
        }
      }}
    >
      <div className="relative flex h-[210px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)] [perspective:900px]">
        {items.map((item, i) => {
          let offset = i - active;
          if (count > 2) {
            if (offset > count / 2) offset -= count;
            if (offset < -count / 2) offset += count;
          }
          const abs = Math.abs(offset);
          const isCenter = offset === 0;
          return (
            <motion.button
              key={`${item.label}-${i}`}
              type="button"
              aria-label={item.label}
              aria-pressed={isCenter}
              onClick={() => setActive(i)}
              animate={
                reduced
                  ? { opacity: isCenter ? 1 : 0.4, x: offset * 120, scale: isCenter ? 1 : 0.82 }
                  : {
                      opacity: abs > 2 ? 0 : 1 - abs * 0.25,
                      x: offset * 92,
                      scale: 1 - abs * 0.16,
                      rotateY: offset * -24,
                    }
              }
              transition={reduced ? { duration: 0 } : SPRING}
              style={{ zIndex: count - abs }}
              className="absolute h-[156px] w-[156px] cursor-pointer overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              <img src={item.src} alt={item.label} draggable={false} className="size-full object-cover" />
            </motion.button>
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Previous image"
          onClick={() => step(-1)}
          className="grid size-8 cursor-pointer place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>
        <span className="min-w-[90px] text-center text-xs font-semibold text-[var(--text-primary)]">
          {items[active]?.label ?? ''}
        </span>
        <button
          type="button"
          aria-label="Next image"
          onClick={() => step(1)}
          className="grid size-8 cursor-pointer place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
