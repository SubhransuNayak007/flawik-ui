import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const DURATION_INSTANT = { duration: 0 };
const EASE_OUT = [0.23, 1, 0.32, 1];
const FIELD_SIZE = 206;
const HALF = FIELD_SIZE / 2;
const TAU = Math.PI * 2;
const TOKEN_COLOR = /^var\((--[^)]+)\)$/;

const cx = (...args) => args.filter(Boolean).join(' ');

function smoothstep(a, b, x) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

const pixels = Array.from({ length: FIELD_SIZE * FIELD_SIZE }, (_, i) => {
  const x = (i % FIELD_SIZE) - HALF;
  const y = Math.floor(i / FIELD_SIZE) - HALF;
  const r = Math.hypot(x, y);
  if (r < 47 || r > 98) return null;
  return {
    angle: ((Math.atan2(y, x) + Math.PI / 2 + TAU) % TAU) / TAU,
    r,
    texture: (Math.floor(((i + 1) * 0x4_5d_9f_3b) / 1024) % 1024) / 1024,
    x,
    y,
  };
});

function HaloField({ active, reduced, segments, total }) {
  const ref = useRef(null);
  const target = useRef(active);
  const weights = useRef([]);
  const staticTarget = reduced ? active : undefined;

  useEffect(() => {
    target.current = active;
  }, [active]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!(canvas && ctx)) return;

    const palette = document.createElement('canvas');
    palette.width = segments.length || 1;
    palette.height = 1;
    const picker = palette.getContext('2d');
    if (!picker) return;

    const css = getComputedStyle(canvas);
    let elapsed = 0;
    const sectors = segments.map((segment, i) => {
      const match = TOKEN_COLOR.exec(segment.ink);
      picker.fillStyle = match
        ? css.getPropertyValue(match[1] ?? '').trim() || '#007aff'
        : segment.ink;
      picker.fillRect(i, 0, 1, 1);
      const start = elapsed;
      elapsed += Math.max(0, segment.value) / (total || 1);
      return { end: elapsed - 0.012, start };
    });

    const rgb = picker.getImageData(0, 0, palette.width, 1).data;
    const lookup = pixels.map((pixel) =>
      pixel
        ? sectors.findIndex(
            (sector) => pixel.angle >= sector.start && pixel.angle < sector.end,
          )
        : -1,
    );
    const img = ctx.createImageData(FIELD_SIZE, FIELD_SIZE);
    let frame = 0;
    let visible = true;
    let last = Number.NEGATIVE_INFINITY;

    const draw = (now) => {
      if (visible && now - last >= 29) {
        last = now;
        const t = reduced ? 0 : now * 0.001;
        for (const [i] of sectors.entries()) {
          const aim = i === (staticTarget ?? target.current) ? 1 : 0.15;
          const previous = weights.current[i] ?? aim;
          weights.current[i] = reduced
            ? aim
            : previous + (aim - previous) * 0.17;
        }
        for (let i = 0; i < pixels.length; i++) {
          const p = pixels[i];
          const sector = lookup[i] ?? -1;
          if (!p || sector < 0) continue;
          const weight = weights.current[sector] ?? 0;
          const d = Math.abs(p.r - 72);
          const edge = 1 - smoothstep(10, 14, d);
          const wake = Math.sin(p.x * 0.095 + p.y * 0.06 + t * 1.15);
          const flow =
            Math.sin(0.27 * p.x - 0.18 * p.y + wake * 2.9 + t * 1.9) *
            Math.cos(p.y * 0.22 + p.x * 0.13 + wake * 2.1 - t * 1.25);
          const filaments = smoothstep(0.42, 0.95, flow * 0.85 + wake * 0.32);
          const bright = smoothstep(0.7, 1, filaments) * 0.78;
          const glow = Math.exp(-d / 6.3) * weight * (0.25 + 0.75 * filaments);
          const pixel = i * 4;
          for (let c = 0; c < 3; c++) {
            img.data[pixel + c] =
              (rgb[sector * 4 + c] ?? 0) * (0.7 + filaments * 0.56) +
              bright * 220;
          }
          img.data[pixel + 3] =
            255 *
            Math.min(
              1,
              weight * edge * (0.18 + filaments * 0.73 + p.texture * 0.12) +
                glow * 0.63,
            );
        }
        ctx.putImageData(img, 0, 0);
      }
      if (!reduced && visible) {
        frame = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      const next = entry?.isIntersecting ?? false;
      if (next !== visible) {
        cancelAnimationFrame(frame);
        visible = next;
        if (visible) {
          draw(performance.now());
        }
      }
    });
    observer.observe(canvas);
    draw(performance.now());
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [reduced, segments, staticTarget, total]);

  return (
    <canvas
      inert=""
      className="pointer-events-none absolute inset-0 size-full"
      height={FIELD_SIZE}
      ref={ref}
      width={FIELD_SIZE}
    />
  );
}

const radius = 72;
const center = 103;
const circle = Math.PI * 2 * radius;

/**
 * SmoothAllocationHalo — interactive radial allocation chart with animated canvas filament ring.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAllocationHalo({ segments = [], className }) {
  const reduced = useReducedMotion();
  const total = segments.reduce(
    (sum, item) => sum + Math.max(0, item.value),
    0,
  );
  const [picked, setPicked] = useState(0);
  const [preview, setPreview] = useState(null);
  const active = preview ?? picked;
  let progress = 0;
  const transition = reduced
    ? DURATION_INSTANT
    : { duration: 0.25, ease: EASE_OUT };
  const focus = segments[active] ?? segments[0];

  return (
    <div
      className={cx(
        'grid w-full max-w-[37rem] grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] items-center gap-2 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-3 text-[var(--text-primary)] sm:grid-cols-[1.25fr_1fr] sm:gap-5 sm:p-6',
        className,
      )}
    >
      <div className="relative mx-auto w-full max-w-60">
        <HaloField
          active={active}
          reduced={Boolean(reduced)}
          segments={segments}
          total={total}
        />
        <svg
          aria-hidden="true"
          className="block w-full overflow-visible"
          viewBox="0 0 206 206"
        >
          {[49, 56, 88, 94].map((r) => (
            <circle
              className="stroke-[var(--border)]"
              cx={center}
              cy={center}
              fill="none"
              key={r}
              r={r}
              strokeDasharray={r % 2 ? '1 3' : undefined}
            />
          ))}
          {segments.map((item, index) => {
            const arc = (Math.max(0, item.value) / (total || 1)) * circle;
            const degrees = (progress / circle) * 360 - 90;
            progress += arc;
            if (arc <= 6) return null;
            return (
              <motion.g
                animate={{ opacity: index === active ? 1 : 0.25 }}
                initial={false}
                key={item.label}
                transition={transition}
              >
                <motion.circle
                  animate={{ opacity: index === active ? 1 : 0.72 }}
                  cx={center}
                  cy={center}
                  data-allocation-arc={index}
                  fill="none"
                  initial={false}
                  onPointerEnter={() => setPreview(index)}
                  onPointerLeave={() => setPreview(null)}
                  r={radius}
                  stroke={item.ink}
                  strokeDasharray={`${arc - 6} ${circle}`}
                  strokeOpacity=".16"
                  strokeWidth="24"
                  transform={`rotate(${degrees} ${center} ${center})`}
                  transition={transition}
                />
                <circle
                  className="pointer-events-none"
                  cx={center}
                  cy={center}
                  fill="none"
                  r={84}
                  stroke={item.ink}
                  strokeDasharray={`${Math.max(0, ((arc - 6) * 84) / radius)} ${circle * 2}`}
                  strokeOpacity=".75"
                  strokeWidth="0.8"
                  transform={`rotate(${degrees} ${center} ${center})`}
                />
              </motion.g>
            );
          })}
        </svg>
        <div
          aria-live="polite"
          className="pointer-events-none absolute inset-0 grid place-content-center text-center"
        >
          <div className="text-2xl font-semibold tracking-tight tabular-nums">
            {total ? (((focus?.value ?? 0) * 100) / total).toFixed(1) : '0'}%
          </div>
          <div className="text-[0.65rem] text-[var(--text-secondary)]">
            {focus?.label}
          </div>
        </div>
      </div>
      <div>
        <div className="mb-2 text-sm font-semibold tracking-tight">
          Allocation
        </div>
        {segments.map((item, index) => (
          <button
            aria-pressed={active === index}
            className={cx(
              'flex min-h-10 w-full cursor-pointer items-center gap-2 rounded-lg px-2 text-left text-xs outline-none transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]',
              active === index
                ? 'bg-[var(--sunken)] font-semibold text-[var(--text-primary)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
            )}
            data-allocation-row={index}
            key={item.label}
            onBlur={() => setPreview(null)}
            onClick={() => setPicked(index)}
            onFocus={() => setPreview(index)}
            onPointerEnter={() => setPreview(index)}
            onPointerLeave={() => setPreview(null)}
            type="button"
          >
            <span
              className="size-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: item.ink }}
            />
            {item.label}
            <span className="ml-auto tabular-nums">{item.value}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
