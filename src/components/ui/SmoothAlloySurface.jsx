import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const SPRING_SNAPPY = { type: 'spring', stiffness: 420, damping: 32 };

const cx = (...args) => args.filter(Boolean).join(' ');

const ACCENTS = {
  silver: 'var(--neutral-400)',
  titanium: 'var(--component-accent)',
  graphite: 'var(--neutral-700)',
};

/**
 * SmoothAlloySurface — brushed metallic sheen surface that tracks pointer movement.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAlloySurface({
  className,
  children,
  finish = 'silver',
  onPointerMove,
  onPointerLeave,
  ...props
}) {
  const reduced = useReducedMotion();
  const offset = useMotionValue(0);
  const x = useSpring(offset, SPRING_SNAPPY);
  const accent = ACCENTS[finish] ?? ACCENTS.silver;

  return (
    <div
      {...props}
      className={cx(
        'relative isolate overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)]',
        className,
      )}
      onPointerLeave={(event) => {
        offset.set(0);
        onPointerLeave?.(event);
      }}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        if (
          reduced ||
          !window.matchMedia('(hover: hover) and (pointer: fine)').matches
        ) {
          return;
        }
        const rect = event.currentTarget.getBoundingClientRect();
        offset.set(event.clientX - rect.left - rect.width / 2);
      }}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-full inset-y-0 -z-10 opacity-35"
        style={{
          background: `repeating-linear-gradient(0deg, transparent 0 2px, var(--neutral-300) 3px), linear-gradient(115deg, var(--neutral-200) 30%, ${accent} 39%, var(--neutral-50) 48%, var(--neutral-400) 54%, var(--neutral-100) 61%, ${accent} 70%)`,
          x: reduced ? 0 : x,
        }}
      />
      {children}
    </div>
  );
}
