import React, { useEffect, useRef } from 'react';

export interface LetterGlitchMatrixProps {
  characters?: string;
  cellSize?: number;
  speedMs?: number;
  className?: string;
}

export default function LetterGlitchMatrix({
  characters = 'FLAWIK01CATS#*/+-=<>',
  cellSize = 20,
  speedMs = 90,
  className = '',
}: LetterGlitchMatrixProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<{ x: number; y: number; inside: boolean }>({
    x: -1000,
    y: -1000,
    inside: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let cells: { char: string; shade: number; blue: boolean }[] = [];

    const readPalette = () => {
      const dark = document.documentElement.classList.contains('dark');
      return {
        bg: dark ? '#0A0A0A' : '#FAFAFA',
        shades: dark
          ? ['#262626', '#404040', '#525252', '#A3A3A3', '#FFFFFF']
          : ['#E5E5E5', '#D4D4D4', '#A3A3A3', '#525252', '#0A0A0A'],
        accent: dark ? '#4DA3FF' : '#007AFF',
      };
    };

    const pickChar = () => characters[Math.floor(Math.random() * characters.length)];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.max(1, Math.floor(width / cellSize));
      rows = Math.max(1, Math.floor(height / cellSize));
      cells = Array.from({ length: cols * rows }, () => ({
        char: pickChar(),
        shade: Math.floor(Math.random() * 4),
        blue: Math.random() > 0.96,
      }));
    };

    const draw = () => {
      const palette = readPalette();
      ctx.fillStyle = palette.bg;
      ctx.fillRect(0, 0, width, height);
      ctx.font = `600 ${Math.round(cellSize * 0.62)}px "SF Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      const inside = pointerRef.current.inside;

      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const idx = r * cols + c;
          const cell = cells[idx];
          const cx = c * cellSize + cellSize * 0.5;
          const cy = r * cellSize + cellSize * 0.5;
          const dist = inside ? Math.hypot(px - cx, py - cy) : 9999;

          if (dist < 76) {
            ctx.fillStyle = dist < 34 ? palette.accent : palette.shades[4];
          } else if (cell.blue) {
            ctx.fillStyle = palette.accent;
          } else {
            ctx.fillStyle = palette.shades[cell.shade];
          }
          ctx.fillText(cell.char, cx, cy);
        }
      }
    };

    resize();
    draw();

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);

    let raf = 0;
    let lastSwap = performance.now();

    const loop = (now: number) => {
      if (!reduced && now - lastSwap >= speedMs) {
        lastSwap = now;
        const updates = Math.max(4, Math.floor(cells.length * 0.05));
        for (let i = 0; i < updates; i += 1) {
          const idx = Math.floor(Math.random() * cells.length);
          const cell = cells[idx];
          if (!cell) continue;
          cell.char = pickChar();
          cell.shade = Math.floor(Math.random() * 5);
          cell.blue = Math.random() > 0.965;
        }
      }
      draw();
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [cellSize, characters, speedMs]);

  return (
    <div
      className={`relative h-56 w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--elevated)] ${className}`}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          inside: true,
        };
      }}
      onPointerLeave={() => {
        pointerRef.current.inside = false;
      }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_center,transparent_32%,var(--bg)_110%)]">
        <span className="rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-4 py-1.5 text-[13px] font-semibold text-[var(--text-primary)] backdrop-blur-sm">
          Signal field active
        </span>
      </div>
    </div>
  );
}
