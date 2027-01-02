import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Cat } from 'lucide-react';

export interface TiltedDepthCardProps {
  title?: string;
  subtitle?: string;
  badge?: string;
  maxTilt?: number;
  className?: string;
}

export default function TiltedDepthCard({
  title = 'Mochi, Senior Inspector',
  subtitle = 'Reviews every hairline border and nap spot in the library.',
  badge = 'Shelf 04',
  maxTilt = 14,
  className = '',
}: TiltedDepthCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const sx = useSpring(mx, { stiffness: 260, damping: 24 });
  const sy = useSpring(my, { stiffness: 260, damping: 24 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const glossX = useTransform(sx, [-0.5, 0.5], ['0%', '100%']);
  const glossY = useTransform(sy, [-0.5, 0.5], ['0%', '100%']);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div style={{ perspective: 900 }} className={`inline-block ${className}`}>
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative h-64 w-72 overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-xl"
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-16 opacity-40"
          style={{
            background:
              'radial-gradient(circle at center, rgba(255,255,255,0.45), transparent 58%)',
            left: glossX,
            top: glossY,
            transform: 'translate(-50%, -50%)',
          }}
        />

        <div style={{ transform: 'translateZ(24px)' }} className="flex h-full flex-col justify-between">
          <div className="flex items-start justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--sunken)] text-[var(--text-primary)]">
              <Cat className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="rounded-full bg-[var(--component-accent-fill,#0071eb)] px-2.5 py-1 text-[11px] font-semibold text-white">
              {badge}
            </span>
          </div>

          <div>
            <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              {title}
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
              {subtitle}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
