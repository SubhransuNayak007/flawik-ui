import React, { useState } from 'react';
import { motion } from 'framer-motion';

export interface FlowingMenuItem {
  label: string;
  marquee: string;
  count?: string;
}

export interface FlowingHoverMenuProps {
  items?: FlowingMenuItem[];
  onSelect?: (item: FlowingMenuItem) => void;
  className?: string;
}

const DEFAULT_ITEMS: FlowingMenuItem[] = [
  { label: 'Typography', marquee: 'Proximity pressure / Focus reticle / Curved loop', count: '12' },
  { label: 'Interaction', marquee: 'Click sparks / Stateful actions / Hold unlock', count: '18' },
  { label: 'Surfaces', marquee: 'Tilted depth / Reflective sheen / Pixel curtain', count: '14' },
  { label: 'Cat Notes', marquee: 'Quiet shelves / Nap logs / Window perch index', count: '06' },
];

export default function FlowingHoverMenu({
  items = DEFAULT_ITEMS,
  onSelect,
  className = '',
}: FlowingHoverMenuProps) {
  const [hovered, setHovered] = useState<{ index: number; fromTop: boolean } | null>(null);

  const handleEnter = (index: number, e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const fromTop = e.clientY - r.top < r.height * 0.5;
    setHovered({ index, fromTop });
  };

  return (
    <nav
      aria-label="Library sections"
      className={`w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      {items.map((item, idx) => {
        const isOpen = hovered?.index === idx;
        const enterY = hovered?.fromTop ? '-100%' : '100%';
        return (
          <button
            key={item.label}
            type="button"
            onMouseEnter={(e) => handleEnter(idx, e)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered({ index: idx, fromTop: true })}
            onBlur={() => setHovered(null)}
            onClick={() => onSelect?.(item)}
            className="relative flex w-full items-center justify-between overflow-hidden border-b border-[var(--border)] px-6 py-5 text-left last:border-b-0 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <span className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              {item.label}
            </span>
            {item.count && (
              <span
                className="text-[12px] font-semibold text-[var(--text-subtle)]"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {item.count}
              </span>
            )}

            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ y: isOpen ? '0%' : enterY }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 flex items-center bg-[var(--accent)] px-6 text-[var(--accent-contrast)]"
            >
              <span className="whitespace-nowrap text-[14px] font-semibold tracking-[-0.01em]">
                {item.marquee}
              </span>
            </motion.div>
          </button>
        );
      })}
    </nav>
  );
}
