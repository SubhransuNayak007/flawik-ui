import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export interface TrueFocusHeadlineProps {
  sentence?: string;
  blurAmount?: number;
  intervalMs?: number;
  manualOnHover?: boolean;
  className?: string;
}

interface BoxRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export default function TrueFocusHeadline({
  sentence = 'Quiet interfaces for curious cats',
  blurAmount = 4,
  intervalMs = 2000,
  manualOnHover = true,
  className = '',
}: TrueFocusHeadlineProps) {
  const words = sentence.split(/\s+/).filter(Boolean);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [rect, setRect] = useState<BoxRect>({ x: 0, y: 0, width: 0, height: 0 });
  const [reduced, setReduced] = useState(false);

  const currentIndex = hovered !== null ? hovered : activeIndex;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (reduced || hovered !== null || words.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [hovered, intervalMs, reduced, words.length]);

  useLayoutEffect(() => {
    const measure = () => {
      const container = containerRef.current;
      const target = wordRefs.current[currentIndex];
      if (!container || !target) return;
      const c = container.getBoundingClientRect();
      const t = target.getBoundingClientRect();
      setRect({
        x: t.left - c.left,
        y: t.top - c.top,
        width: t.width,
        height: t.height,
      });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [currentIndex, sentence]);

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 px-4 py-3 ${className}`}
      onMouseLeave={() => setHovered(null)}
    >
      {words.map((word, idx) => {
        const isActive = idx === currentIndex;
        return (
          <button
            key={`${word}-${idx}`}
            ref={(el) => {
              wordRefs.current[idx] = el;
            }}
            type="button"
            onMouseEnter={() => {
              if (manualOnHover) setHovered(idx);
            }}
            onFocus={() => setActiveIndex(idx)}
            onClick={() => setActiveIndex(idx)}
            className="relative rounded px-1.5 py-0.5 text-[clamp(1.6rem,3.6vw,2.6rem)] font-semibold leading-tight tracking-[-0.03em] outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            style={{
              color: isActive ? 'var(--text-primary)' : 'var(--text-subtle)',
              filter: isActive ? 'blur(0px)' : `blur(${blurAmount}px)`,
              opacity: isActive ? 1 : 0.6,
              transition: reduced ? 'none' : 'filter 280ms ease, opacity 280ms ease, color 280ms ease',
            }}
          >
            {word}
          </button>
        );
      })}

      {rect.width > 0 && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0"
          animate={{
            x: rect.x - 6,
            y: rect.y - 4,
            width: rect.width + 12,
            height: rect.height + 8,
          }}
          transition={
            reduced
              ? { duration: 0 }
              : { type: 'spring', stiffness: 420, damping: 32, mass: 0.8 }
          }
        >
          <span className="absolute left-0 top-0 h-3 w-3 rounded-tl-[4px] border-l-2 border-t-2 border-[var(--component-accent,#007aff)]" />
          <span className="absolute right-0 top-0 h-3 w-3 rounded-tr-[4px] border-r-2 border-t-2 border-[var(--component-accent,#007aff)]" />
          <span className="absolute bottom-0 left-0 h-3 w-3 rounded-bl-[4px] border-b-2 border-l-2 border-[var(--component-accent,#007aff)]" />
          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-br-[4px] border-b-2 border-r-2 border-[var(--component-accent,#007aff)]" />
        </motion.div>
      )}
    </div>
  );
}
