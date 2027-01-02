import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const EASE_IN_OUT = [0.645, 0.045, 0.355, 1];
const cx = (...args) => args.filter(Boolean).join(' ');

function Sheet({ part, index, count, progress }) {
  const offset = index - (count - 1) / 2;
  const y = useTransform(progress, (value) => offset * (value * 43 + 3));
  const transform = useTransform(
    progress,
    (value) => `rotateX(${12 + value * 28}deg) rotateZ(${-2 - value * 13}deg)`,
  );
  const opacity = useTransform(progress, [0, 0.28, 0.7], [0, 0, 1]);

  return (
    <motion.div
      className="absolute inset-0"
      data-anatomy-layer={part.id}
      style={{ y, zIndex: index + 1 }}
    >
      <div className="absolute top-1/2 right-[calc(100%-5px)] hidden -translate-y-1/2 items-center gap-1 md:flex">
        <motion.span
          className="whitespace-nowrap text-xs text-[var(--text-secondary)]"
          style={{ opacity }}
        >
          {part.label}
        </motion.span>
        <motion.span
          aria-hidden="true"
          className="block h-px w-9 bg-[var(--border-strong)]"
          style={{ opacity }}
        />
      </div>
      <motion.div
        className="absolute inset-0 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-3 text-[var(--text-primary)] shadow-sm"
        style={{ transform }}
      >
        {part.content}
      </motion.div>
    </motion.div>
  );
}

/**
 * SmoothAnatomyDeck — isometric exploded-layer deck for inspecting stacked UI layers.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAnatomyDeck({ parts = [], className }) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const progress = useMotionValue(0);
  const task = useRef(null);

  useEffect(() => () => task.current?.stop(), []);

  return (
    <figure
      className={cx(
        'relative grid min-h-[20rem] w-full max-w-[29rem] place-items-center overflow-hidden px-3 pb-12',
        className,
      )}
    >
      <div className="relative h-24 w-48 [perspective:690px]">
        {parts.slice(0, 4).map((part, index) => (
          <Sheet
            count={Math.min(parts.length, 4)}
            index={index}
            key={part.id}
            part={part}
            progress={progress}
          />
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-4 flex justify-center">
        <button
          aria-expanded={open}
          className="min-h-9 cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 text-xs font-semibold text-[var(--text-primary)] outline-none transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
          onClick={() => {
            task.current?.stop();
            setOpen(!open);
            if (reduced) {
              progress.set(open ? 0 : 1);
            } else {
              task.current = animate(progress, open ? 0 : 1, {
                duration: 0.39,
                ease: EASE_IN_OUT,
              });
            }
          }}
          type="button"
        >
          {open ? 'Assemble' : 'Explode'}
        </button>
      </div>
    </figure>
  );
}
