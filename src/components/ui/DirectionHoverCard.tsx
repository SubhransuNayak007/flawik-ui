import React, { useState } from 'react';
import { motion } from 'framer-motion';

type Side = 'top' | 'right' | 'bottom' | 'left';

export interface DirectionHoverCardProps {
  title?: string;
  caption?: string;
  detail?: string;
  className?: string;
}

const OFFSETS: Record<Side, { x: string; y: string }> = {
  top: { x: '0%', y: '-100%' },
  right: { x: '100%', y: '0%' },
  bottom: { x: '0%', y: '100%' },
  left: { x: '-100%', y: '0%' },
};

function detectSide(e: React.PointerEvent<HTMLDivElement>): Side {
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left - r.width / 2) * (r.width > r.height ? r.height / r.width : 1);
  const y = (e.clientY - r.top - r.height / 2) * (r.height > r.width ? r.width / r.height : 1);
  const dir = Math.round((Math.atan2(y, x) * (180 / Math.PI) + 180) / 90 + 3) % 4;
  return (['top', 'right', 'bottom', 'left'] as Side[])[dir];
}

export default function DirectionHoverCard({
  title = 'Window Perch',
  caption = 'Enter from any edge',
  detail = 'The overlay slides in from the exact side your pointer crossed.',
  className = '',
}: DirectionHoverCardProps) {
  const [entry, setEntry] = useState<{ active: boolean; side: Side }>({
    active: false,
    side: 'bottom',
  });

  const offset = OFFSETS[entry.side];

  return (
    <div
      tabIndex={0}
      onPointerEnter={(e) => setEntry({ active: true, side: detectSide(e) })}
      onPointerLeave={(e) => setEntry({ active: false, side: detectSide(e) })}
      onFocus={() => setEntry({ active: true, side: 'bottom' })}
      onBlur={() => setEntry({ active: false, side: 'bottom' })}
      className={`relative h-56 w-80 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--sunken)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,var(--surface),var(--sunken)_70%)]"
      />
      <div className="relative flex h-full flex-col justify-between p-6">
        <span className="text-[12px] font-semibold text-[var(--text-subtle)]">{caption}</span>
        <h3 className="text-[24px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
          {title}
        </h3>
      </div>

      <motion.div
        initial={false}
        animate={entry.active ? { x: '0%', y: '0%' } : { x: offset.x, y: offset.y }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 flex flex-col justify-between bg-[var(--accent)] p-6 text-[var(--accent-contrast)]"
      >
        <span className="text-[12px] font-semibold text-[var(--component-accent,#007aff)]">
          Entered from {entry.side}
        </span>
        <div>
          <h4 className="text-[20px] font-semibold tracking-[-0.02em]">{title}</h4>
          <p className="mt-1.5 text-[13px] opacity-80">{detail}</p>
        </div>
      </motion.div>
    </div>
  );
}
