import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export interface CometTrailCardProps {
  title?: string;
  description?: string;
  tag?: string;
  className?: string;
}

export default function CometTrailCard({
  title = 'Zero-hue Card System',
  description = 'Drag or tilt the surface to pull a clean blue comet highlight along the outer bezel.',
  tag = 'Collector Edition',
  className = '',
}: CometTrailCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 50, py: 50, active: false });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    setTilt({
      rx: (0.5 - y) * 14,
      ry: (x - 0.5) * 14,
      px: x * 100,
      py: y * 100,
      active: true,
    });
  };

  return (
    <div style={{ perspective: 900 }} className={className}>
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={() => setTilt((t) => ({ ...t, rx: 0, ry: 0, active: false }))}
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className="relative w-80 overflow-hidden rounded-3xl p-[1.5px]"
        style={{
          background: tilt.active
            ? `radial-gradient(210px circle at ${tilt.px}% ${tilt.py}%, var(--component-accent, #007aff), var(--border) 62%)`
            : 'var(--border)',
        }}
      >
        <div className="relative flex h-56 flex-col justify-between rounded-[22px] bg-[var(--surface)] p-6">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[var(--sunken)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-secondary)]">
              {tag}
            </span>
            <ArrowUpRight className="h-4 w-4 text-[var(--text-subtle)]" aria-hidden="true" />
          </div>

          <div>
            <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              {title}
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
              {description}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
