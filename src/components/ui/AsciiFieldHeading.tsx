import React, { useEffect, useRef } from 'react';

export interface AsciiFieldHeadingProps {
  text?: string;
  density?: number;
  className?: string;
}

const RAMP = ' .:-=+*#%@';

export default function AsciiFieldHeading({
  text = 'CATS',
  density = 6,
  className = '',
}: AsciiFieldHeadingProps) {
  const preRef = useRef<HTMLPreElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = preRef.current;
    const wrap = wrapRef.current;
    if (!el || !wrap) return;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const cols = 64;
    const rows = 18;
    canvas.width = cols;
    canvas.height = rows;

    const drawGrid = (phase: number) => {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, cols, rows);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 13px "SF Pro", -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, cols * 0.5, rows * 0.52);

      const { data } = ctx.getImageData(0, 0, cols, rows);
      let output = '';

      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < cols; x += 1) {
          const idx = (y * cols + x) * 4;
          const lum = data[idx] / 255;
          const wave = Math.sin(x * 0.16 + phase) * Math.cos(y * 0.35 - phase * 0.6) * 0.18;
          const val = Math.max(0, Math.min(1, lum + (lum > 0.1 ? wave : 0)));
          const rIdx = Math.min(RAMP.length - 1, Math.floor(val * (RAMP.length - 1)));
          output += RAMP[rIdx];
        }
        output += '\n';
      }
      el.textContent = output;
    };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    drawGrid(0);

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      if (!reduced) {
        drawGrid(((now - start) / 1000) * (density * 0.35));
        raf = requestAnimationFrame(tick);
      }
    };
    if (!reduced) raf = requestAnimationFrame(tick);

    const onMove = (e: PointerEvent) => {
      if (reduced) return;
      const r = wrap.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(700px) rotateY(${(px * 18).toFixed(2)}deg) rotateX(${(-py * 14).toFixed(2)}deg)`;
    };

    const onLeave = () => {
      el.style.transform = 'perspective(700px) rotateY(0deg) rotateX(0deg)';
    };

    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, [density, text]);

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label={text}
      className={`flex w-full max-w-xl items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)] px-4 py-8 ${className}`}
    >
      <pre
        ref={preRef}
        aria-hidden="true"
        className="select-none font-mono text-[10px] leading-[1.05] tracking-[0.04em] text-[var(--text-primary)] will-change-transform sm:text-[11px]"
        style={{ transition: 'transform 160ms ease-out' }}
      />
    </div>
  );
}
