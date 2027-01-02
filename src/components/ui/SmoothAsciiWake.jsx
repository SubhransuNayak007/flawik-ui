import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';

const glyphs = {
  grain: '.,:;o',
  type: '.,:;+=%@',
  wire: '.:-=+*#',
};
const STEP = 10;
const LIFE = 620;

const cx = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothAsciiWake — pointer-driven ASCII glyph wake rendered on a 2D canvas.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAsciiWake({
  children,
  className,
  pattern = 'type',
}) {
  const root = useRef(null);
  const surface = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const host = root.current;
    const canvas = surface.current;
    const context = canvas?.getContext('2d');
    if (!(host && canvas && context) || reduced) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let last;
    let stamps = [];
    let lastDraw = 0;
    const characters = glyphs[pattern] ?? glyphs.type;

    function paint(now) {
      frame = 0;
      if (!context) return;
      if (now - lastDraw < 26) {
        frame = requestAnimationFrame(paint);
        return;
      }
      lastDraw = now;
      stamps = stamps.filter((mark) => now - mark.when < LIFE);
      context.clearRect(0, 0, width, height);
      const cells = new Map();
      const columns = Math.ceil(width / STEP);

      for (const point of stamps) {
        const life = Math.max(0, 1 - (now - point.when) / LIFE);
        const size = 27 + Math.min(point.speed * 13, 30) + (1 - life) * 13;
        for (
          let x = Math.max(0, Math.floor((point.x - size) / STEP));
          x < Math.min(columns, Math.ceil((point.x + size) / STEP));
          x += 1
        ) {
          for (
            let y = Math.max(0, Math.floor((point.y - size) / STEP));
            y <
            Math.min(
              Math.ceil(height / STEP),
              Math.ceil((point.y + size) / STEP),
            );
            y += 1
          ) {
            const distance = Math.hypot(x * STEP - point.x, y * STEP - point.y);
            if (distance >= size) continue;
            const key = y * columns + x;
            const fall = life * (1 - distance / size) ** 1.25;
            cells.set(key, Math.max(cells.get(key) ?? 0, fall));
          }
        }
      }

      for (const [at, density] of cells) {
        const noise =
          Math.floor(
            ((at * 1_664_525 + 1_013_904_223) % 4_294_967_296) / 16_777_216,
          ) / 255;
        const value = density * (0.86 + noise * 0.14);
        if (value < 0.04) continue;
        context.globalAlpha = Math.min(0.86, value * 0.8);
        const character =
          characters[
            Math.min(
              characters.length - 1,
              Math.floor(value * characters.length),
            )
          ];
        context.fillText(
          character ?? '.',
          (at % columns) * STEP,
          Math.floor(at / columns) * STEP,
        );
      }

      if (stamps.length) {
        frame = requestAnimationFrame(paint);
      }
    }

    function measure() {
      if (!(host && canvas && context)) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = host.clientWidth;
      height = host.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.fillStyle = getComputedStyle(canvas).color;
      context.font = '9px ui-monospace, monospace';
    }

    function track(event) {
      if (!host || event.pointerType === 'touch') return;
      const { left, top } = host.getBoundingClientRect();
      const when = performance.now();
      const x = event.clientX - left;
      const y = event.clientY - top;
      const previous = last;
      const distance = previous
        ? Math.hypot(previous.x - x, previous.y - y)
        : 0;
      const speed = previous ? distance / Math.max(8, when - previous.when) : 0;
      const steps = previous
        ? Math.min(7, Math.max(1, Math.floor(distance / 9)))
        : 1;
      for (let i = 1; i <= steps; i += 1) {
        const t = i / steps;
        stamps.push({
          speed,
          when,
          x: previous ? previous.x + (x - previous.x) * t : x,
          y: previous ? previous.y + (y - previous.y) * t : y,
        });
      }
      if (stamps.length > 58) {
        stamps = stamps.slice(-58);
      }
      last = { speed, when, x, y };
      if (!frame) {
        frame = requestAnimationFrame(paint);
      }
    }

    function leave() {
      last = undefined;
    }

    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(host);
    host.addEventListener('pointermove', track);
    host.addEventListener('pointerleave', leave);

    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      host.removeEventListener('pointermove', track);
      host.removeEventListener('pointerleave', leave);
      context.clearRect(0, 0, width, height);
    };
  }, [pattern, reduced]);

  return (
    <div
      className={cx('relative isolate overflow-hidden', className)}
      data-ascii-wake=""
      ref={root}
    >
      <canvas
        inert=""
        className="pointer-events-none absolute inset-0 size-full text-[var(--component-accent)]"
        ref={surface}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
