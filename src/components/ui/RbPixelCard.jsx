import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function RbPixelCard({
  title = 'Nori',
  description = 'Catalogs every cardboard box by corner sharpness.',
  cols = 8,
  rows = 5,
  className = '',
}) {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const cells = useMemo(() => {
    return Array.from({ length: cols * rows }, (_, idx) => {
      const r = Math.floor(idx / cols);
      const c = idx % cols;
      const dist = Math.hypot(c - cols / 2, r - rows / 2);
      return { id: idx, delay: dist * 0.03 };
    });
  }, [cols, rows]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative flex h-[196px] w-full max-w-[320px] flex-col justify-between overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-5 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid gap-[2px] p-2"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
        }}
      >
        {cells.map((cell) => (
          <motion.div
            key={cell.id}
            animate={
              reduced
                ? { opacity: hovered ? 0.14 : 0 }
                : { opacity: hovered ? 0.18 : 0, scale: hovered ? 1 : 0.7 }
            }
            transition={{ duration: 0.25, delay: cell.delay }}
            className="rounded-[3px] bg-[var(--component-accent,#007aff)]"
          />
        ))}
      </div>

      <span className="relative z-10 w-fit rounded-full border border-[var(--border)] bg-[var(--elevated)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--component-accent,#007aff)]">
        Pixel Card
      </span>

      <div className="relative z-10">
        <p className="text-[18px] font-semibold text-[var(--text-primary)]">{title}</p>
        <p className="mt-1 text-[12px] text-[var(--text-secondary)]">{description}</p>
      </div>
    </div>
  );
}
