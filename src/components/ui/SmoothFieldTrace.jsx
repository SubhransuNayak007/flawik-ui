import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.23, 1, 0.32, 1];
const DURATION_INSTANT = { duration: 0 };
const cn = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothFieldTrace — draws animated SVG cubic-bezier connector lines from
 * `[data-trace-origin]` to any `[data-trace-target]` whose ID is in `targets`.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFieldTrace({ children, className = '', targets = [] }) {
  const panel = useRef(null);
  const [routes, setRoutes] = useState([]);
  const reduced = Boolean(useReducedMotion());

  useEffect(() => {
    const host = panel.current;
    const origin = host?.querySelector('[data-trace-origin]');
    if (!(host && origin)) return undefined;

    const fields = [...host.querySelectorAll('[data-trace-target]')];
    const measure = () => {
      const area = host.getBoundingClientRect();
      const a = origin.getBoundingClientRect();
      setRoutes(
        fields.flatMap((field, index) => {
          const id = field.getAttribute('data-trace-target');
          if (!(id && targets.includes(id))) return [];
          const b = field.getBoundingClientRect();
          const direction = index % 2 ? 1 : -1;
          const sx = (direction > 0 ? a.right : a.left) - area.left;
          const ex = (direction > 0 ? b.right : b.left) - area.left;
          const sy = a.y + a.height / 2 - area.top;
          const ey = b.y + b.height / 2 - area.top;
          const bend = Math.min(37, 17 + Math.abs(ey - sy) * 0.18) * direction;
          return [
            {
              id,
              path: `M${sx},${sy} C${sx + bend},${sy} ${ex + bend},${ey} ${ex},${ey}`,
              x: ex,
              y: ey,
            },
          ];
        }),
      );
    };

    const observer = new ResizeObserver(measure);
    for (const element of [host, origin, ...fields]) {
      observer.observe(element);
    }
    measure();
    return () => observer.disconnect();
  }, [targets]);

  const transition = reduced ? DURATION_INSTANT : { duration: 0.4, ease: EASE_OUT };

  return (
    <div className={cn('relative isolate px-6', className)} ref={panel}>
      {children}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full overflow-visible text-[var(--component-accent,#007aff)]"
        data-trace-routes=""
      >
        <AnimatePresence initial={false}>
          {routes.map(({ id, path, x, y }) => (
            <motion.g animate={{ opacity: 1 }} exit={{ opacity: 0 }} initial={false} key={id} transition={transition}>
              <motion.path
                animate={{ pathLength: 1 }}
                d={path}
                exit={reduced ? undefined : { pathLength: 0 }}
                fill="none"
                initial={reduced ? false : { pathLength: 0 }}
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.5"
                transition={transition}
              />
              <motion.circle
                animate={{ opacity: 1 }}
                cx={x}
                cy={y}
                exit={{ opacity: 0 }}
                fill="currentColor"
                initial={reduced ? false : { opacity: 0 }}
                r={2.5}
                transition={reduced ? DURATION_INSTANT : { delay: 0.25, duration: 0.15 }}
              />
            </motion.g>
          ))}
        </AnimatePresence>
      </svg>
    </div>
  );
}
