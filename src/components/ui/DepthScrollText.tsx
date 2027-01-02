import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

export interface DepthScrollTextProps {
  text?: string;
  className?: string;
}

function FloatGlyph({
  char,
  index,
  total,
  progress,
}: {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / Math.max(1, total)) * 0.48;
  const end = Math.min(1, start + 0.45);
  const y = useTransform(progress, [start, end], [42, 0]);
  const scaleY = useTransform(progress, [start, end], [1.65, 1]);
  const scaleX = useTransform(progress, [start, end], [0.78, 1]);
  const opacity = useTransform(progress, [start, end], [0.12, 1]);

  return (
    <motion.span
      style={{ y, scaleY, scaleX, opacity, display: 'inline-block', transformOrigin: '50% 0%' }}
      aria-hidden="true"
      className="will-change-transform"
    >
      {char === ' ' ? '\u00A0' : char}
    </motion.span>
  );
}

export default function DepthScrollText({
  text = 'Scroll to float',
  className = '',
}: DepthScrollTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: containerRef });
  const chars = Array.from(text);

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      aria-label={`${text} — scrollable typography demo`}
      className={`h-60 w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${className}`}
    >
      <div className="flex h-60 flex-col items-center justify-center px-6 text-center">
        <p className="text-[12px] font-semibold text-[var(--component-accent,#007aff)]">
          Scroll inside this frame
        </p>
        <p className="mt-2 max-w-xs text-[13px] text-[var(--text-secondary)]">
          Each character rises with elastic vertical scale tied straight to scroll progress.
        </p>
      </div>
      <div className="sticky bottom-0 top-0 flex h-60 items-center justify-center overflow-hidden px-4">
        <h3 className="text-[clamp(2rem,5vw,3.1rem)] font-semibold tracking-[-0.04em] text-[var(--text-primary)]">
          {chars.map((c, i) => (
            <FloatGlyph
              key={`${c}-${i}`}
              char={c}
              index={i}
              total={chars.length}
              progress={scrollYProgress}
            />
          ))}
        </h3>
      </div>
      <div className="h-44" aria-hidden="true" />
    </div>
  );
}
