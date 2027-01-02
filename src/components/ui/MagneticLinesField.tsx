import React, { useEffect, useRef } from 'react';

export interface MagneticLinesFieldProps {
  rows?: number;
  cols?: number;
  className?: string;
}

export default function MagneticLinesField({
  rows = 8,
  cols = 14,
  className = '',
}: MagneticLinesFieldProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const update = (cx: number, cy: number) => {
      for (let i = 0; i < lineRefs.current.length; i += 1) {
        const el = lineRefs.current[i];
        if (!el) continue;
        const r = el.getBoundingClientRect();
        const x = r.left + r.width * 0.5;
        const y = r.top + r.height * 0.5;
        const dx = cx - x;
        const dy = cy - y;
        const dist = Math.hypot(dx, dy);
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        el.style.transform = `rotate(${angle.toFixed(1)}deg)`;
        el.style.backgroundColor =
          dist < 110 ? 'var(--component-accent, #007aff)' : 'var(--text-primary)';
        el.style.opacity = dist < 110 ? '1' : '0.45';
      }
    };

    const onMove = (e: PointerEvent) => update(e.clientX, e.clientY);
    const onLeave = () => {
      lineRefs.current.forEach((el) => {
        if (!el) return;
        el.style.transform = 'rotate(-45deg)';
        el.style.backgroundColor = 'var(--text-primary)';
        el.style.opacity = '0.45';
      });
    };

    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    return () => {
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const total = rows * cols;

  return (
    <div
      ref={wrapRef}
      aria-label="Magnetic lines field"
      className={`grid w-full max-w-2xl place-items-center gap-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 ${className}`}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: total }, (_, idx) => (
        <span
          key={idx}
          ref={(el) => {
            lineRefs.current[idx] = el;
          }}
          aria-hidden="true"
          className="block h-[2px] w-5 rounded-full bg-[var(--text-primary)] opacity-45 will-change-transform"
          style={{
            transform: 'rotate(-45deg)',
            transition: 'background-color 180ms ease, opacity 180ms ease',
          }}
        />
      ))}
    </div>
  );
}
