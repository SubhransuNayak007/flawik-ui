import React, { useCallback, useEffect, useRef, useState } from 'react';

export interface ProximityPressureTextProps {
  text?: string;
  radius?: number;
  minScale?: number;
  maxScale?: number;
  minWeight?: number;
  maxWeight?: number;
  className?: string;
}

export default function ProximityPressureText({
  text = 'PURR',
  radius = 150,
  minScale = 0.88,
  maxScale = 1.28,
  minWeight = 400,
  maxWeight = 800,
  className = '',
}: ProximityPressureTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const applyFrame = useCallback(() => {
    const nodes = charRefs.current;
    const { x, y, active } = pointerRef.current;

    for (let i = 0; i < nodes.length; i += 1) {
      const el = nodes[i];
      if (!el) continue;
      if (!active || reduced) {
        el.style.transform = 'translate3d(0, 0, 0) scaleY(1) scaleX(1)';
        el.style.fontWeight = String(Math.round((minWeight + maxWeight) * 0.5));
        el.style.opacity = '1';
        el.style.color = 'var(--text-primary)';
        continue;
      }

      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const dist = Math.hypot(x - cx, y - cy);
      const t = Math.max(0, 1 - dist / radius);
      const eased = t * t * (3 - 2 * t);

      const scaleY = minScale + (maxScale - minScale) * eased;
      const scaleX = 1 - (eased * 0.08) + (eased * 0.14);
      const lift = -eased * 10;
      const weight = Math.round(minWeight + (maxWeight - minWeight) * eased);

      el.style.transform = `translate3d(0, ${lift.toFixed(2)}px, 0) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      el.style.fontWeight = String(weight);
      el.style.opacity = (0.62 + eased * 0.38).toFixed(3);
      el.style.color = eased > 0.58 ? 'var(--component-accent, #007aff)' : 'var(--text-primary)';
    }
  }, [maxScale, maxWeight, minScale, minWeight, radius, reduced]);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      applyFrame();
      raf = requestAnimationFrame(tick);
    };
    if (!reduced) {
      raf = requestAnimationFrame(tick);
    } else {
      applyFrame();
    }
    return () => cancelAnimationFrame(raf);
  }, [applyFrame, reduced]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerRef.current.x = e.clientX;
    pointerRef.current.y = e.clientY;
    pointerRef.current.active = true;
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  const chars = Array.from(text);

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label={text}
      className={`select-none flex items-center justify-center flex-wrap gap-x-[0.04em] py-6 px-4 cursor-default ${className}`}
    >
      {chars.map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          ref={(el) => {
            charRefs.current[idx] = el;
          }}
          aria-hidden="true"
          className="inline-block origin-bottom text-[clamp(2.75rem,7vw,5rem)] leading-none tracking-[-0.04em] will-change-transform"
          style={{
            color: 'var(--text-primary)',
            transition: 'color 160ms ease, opacity 160ms ease',
            minWidth: char === ' ' ? '0.32em' : undefined,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </div>
  );
}
