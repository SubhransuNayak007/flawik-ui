'use client';
import { useState, useRef, useEffect, useLayoutEffect, useId, useMemo } from 'react';

const sample = [
  184, 212, 259, 211, 216, 137, 172, 331, 394, 358, 302, 312, 284, 343, 486, 457, 544, 617, 582,
  653, 586, 472, 391, 437, 414, 381, 499, 556, 612, 588, 713, 759, 824, 753, 766, 663, 526, 505,
  472, 486, 549, 530, 653, 667, 622, 517, 558, 591
].map((value, i) => ({
  label: `${String(Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`,
  value
}));

const format = new Intl.NumberFormat('en-US');
const clamp = (i, n) => Math.max(0, Math.min(n - 1, Math.round(i)));
const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 2 });

function Readout({ text, index, measure }) {
  const [roll, setRoll] = useState({
    from: { text, index },
    to: { text, index },
    direction: 1,
    position: 0,
    velocity: 0
  });
  const target = useRef({ text, index });
  const start = useRef(() => {});

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wheel = { from: target.current, to: target.current, direction: 1, position: 0, velocity: 0 };
    let frame = 0;
    let last = 0;
    function settle() {
      cancelAnimationFrame(frame);
      frame = 0;
      wheel.from = wheel.to = target.current;
      wheel.position = wheel.velocity = 0;
      setRoll({ ...wheel });
    }
    function tick(now) {
      const goal = target.current;
      const reverse = (goal.index - wheel.from.index) * wheel.direction < 0;
      const dest = goal.text === wheel.from.text ? 0 : goal.text === wheel.to.text ? 1 : reverse ? -1 : 2;
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.05));
      last = now;
      const rate = dest === 2 || dest === -1 ? 18 : 27;
      const distance = wheel.position - dest;
      const slope = wheel.velocity + rate * distance;
      const decay = Math.exp(-rate * dt);
      wheel.position = dest + (distance + slope * dt) * decay;
      wheel.velocity = (wheel.velocity - rate * slope * dt) * decay;
      if (dest === 2 && wheel.position >= 1) {
        wheel.from = wheel.to;
        wheel.to = goal;
        wheel.position -= 1;
      } else if (dest === -1 && wheel.position <= 0) {
        wheel.to = wheel.from;
        wheel.from = goal;
        wheel.position += 1;
      }
      if ((dest === 0 && wheel.position < 0.002) || (dest === 1 && wheel.position > 0.998)) {
        settle();
        return;
      }
      setRoll({ ...wheel });
      frame = requestAnimationFrame(tick);
    }
    start.current = () => {
      const next = target.current;
      if (reduced.matches) {
        settle();
        return;
      }
      if (frame) {
        if (wheel.position < 0.03 && (next.index - wheel.from.index) * wheel.direction > 0) wheel.to = next;
        return;
      }
      if (next.text === wheel.from.text) {
        wheel.from = next;
        return;
      }
      wheel.direction = next.index >= wheel.from.index ? 1 : -1;
      wheel.to = next;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    reduced.addEventListener('change', settle);
    return () => {
      cancelAnimationFrame(frame);
      reduced.removeEventListener('change', settle);
    };
  }, []);

  useLayoutEffect(() => {
    target.current = { text, index };
    start.current();
  }, [text, index]);

  const before = Array.from(roll.from.text);
  const after = Array.from(roll.to.text);
  const aligned = before.length === after.length;
  const blur = Math.min(1.05, Math.abs(roll.velocity) * 0.072);
  const style = (offset) => {
    const y = (offset - roll.position) * roll.direction;
    return {
      transform: `translateY(${y * 84}%) scaleY(${1 - y * y * 0.15})`,
      opacity: Math.min(1, (1 - Math.abs(y)) * 2.5),
      filter: blur > 0.1 ? `blur(${blur.toFixed(2)}px)` : undefined
    };
  };

  return (
    <span
      className="inline-grid whitespace-pre text-[34px] font-semibold leading-[40px] tracking-[-.05em] text-[var(--text-primary)] before:invisible before:content-[attr(data-measure)] before:[grid-area:1/1]"
      data-measure={measure}
    >
      <span className="-mx-[6px] -my-[4px] flex px-[6px] py-[4px] [grid-area:1/1] [mask-image:linear-gradient(to_bottom,transparent,#000_21%,#000_81%,transparent)]">
        {(aligned ? before : [roll.from.text]).map((char, i) => {
          const next = aligned ? after[i] : roll.to.text;
          return (
            <span className="relative" key={i}>
              {char === next ? (
                char
              ) : (
                <>
                  <span className="block" style={style(0)}>
                    {char}
                  </span>
                  <span
                    className="absolute left-0 top-0 before:content-[attr(data-in)]"
                    style={style(1)}
                    data-in={next}
                  />
                </>
              )}
            </span>
          );
        })}
      </span>
    </span>
  );
}

function trace(data, rounded) {
  const values = data.map((p) => Math.max(0, p.value));
  const peak = values.reduce((max, v) => Math.max(v, max), 0) || 1;
  const order = 10 ** Math.floor(Math.log10(peak));
  const top = Math.ceil(peak / order) * order;
  const last = values.length - 1;
  const y = values.map((v) => 100 - (v / top) * 100);
  const tangent = y.map((v, i) => {
    const left = v - y[i - 1];
    const right = y[i + 1] - v;
    if (i === 0) return right;
    if (i === last) return left;
    return left * right > 0 ? (2 * left * right) / (left + right) : 0;
  });
  const step = 1000 / Math.max(1, last);
  const d = y
    .map((v, i) => {
      if (i === 0) return `M0 ${v}`;
      if (!rounded) return `L${i * step} ${v}`;
      return `C${(i - 2 / 3) * step} ${y[i - 1] + tangent[i - 1] / 3} ${(i - 1 / 3) * step} ${v - tangent[i] / 3} ${i * step} ${v}`;
    })
    .join('');
  const sampleY = (f) => {
    if (last < 1) return y[0] ?? 100;
    const i = Math.min(Math.floor(f * last), last - 1);
    const u = f * last - i;
    if (!rounded) return y[i] + (y[i + 1] - y[i]) * u;
    return y[i] + (y[i + 1] - y[i]) * u * u * (3 - 2 * u) + u * (1 - u) * ((1 - u) * tangent[i] - u * tangent[i + 1]);
  };
  return { d: last === 0 ? `M0 ${y[0]}H1000` : d, sampleY, top };
}

export default function RbActivityRibbon({
  data = sample,
  label = 'Purrs logged',
  unit = 'purrs',
  index,
  defaultIndex,
  onIndexChange,
  formatValue = format.format,
  color = 'var(--component-accent, #007AFF)',
  width = 388,
  height = 115,
  strokeWidth = 2.25,
  rounded = true,
  showGrid = true,
  showDelta = true,
  showRange = true,
  className = ''
}) {
  const n = data.length;
  const [cursor, setCursor] = useState(defaultIndex ?? Math.max(0, n - 1));
  const selected = clamp(index ?? cursor, n);
  const [engaged, setEngaged] = useState(false);

  const graphic = useMemo(() => trace(data, rounded), [data, rounded]);
  const measure = useMemo(
    () =>
      data.reduce((widest, p) => {
        const next = formatValue(p.value);
        return next.length > widest.length ? next : widest;
      }, ''),
    [data, formatValue]
  );
  const id = useId().replace(/:/g, '');
  const plot = useRef(null);
  const fraction = n > 1 ? selected / (n - 1) : 0.5;
  const progress = useRef(fraction);
  const layoutLabels = useRef(() => {});

  useEffect(() => {
    const el = plot.current;
    const stamp = el?.querySelector('[data-stamp]');
    if (!el || !stamp || !showRange) return;
    const ticks = Array.from(el.querySelectorAll('[data-tick]'));
    const resize = () => {
      const w = el.clientWidth;
      const half = stamp.offsetWidth / 2;
      const boxes = ticks.map((tick) => {
        const left = Number(tick.dataset.tick) * (w - tick.offsetWidth);
        return { tick, left, right: left + tick.offsetWidth };
      });
      layoutLabels.current = (f) => {
        const x = Math.min(w - 12, Math.max(12, w * f));
        for (const { tick, left, right } of boxes) {
          const gap = Math.max(left - x, x - right) - half;
          tick.style.opacity = String(Math.max(0, Math.min(1, (gap - 4) / 12)));
        }
      };
      layoutLabels.current(progress.current);
    };
    const observer = new ResizeObserver(resize);
    [el, stamp, ...ticks].forEach((target) => observer.observe(target));
    resize();
    return () => {
      observer.disconnect();
      layoutLabels.current = () => {};
    };
  }, [n, showRange]);

  useEffect(() => {
    const el = plot.current;
    if (!el) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const from = progress.current;
    const duration = still ? 0 : Math.min(260, 80 + Math.abs(from - fraction) * 350);
    let frame = 0;
    const start = performance.now();
    function draw(now) {
      const t = duration ? Math.max(0, Math.min(1, (now - start) / duration)) : 1;
      const f = fraction + (from - fraction) * (1 - t) ** 3;
      progress.current = f;
      layoutLabels.current(f);
      el?.style.setProperty('--ac-x', `${f * 100}%`);
      el?.style.setProperty('--ac-y', `${graphic.sampleY(f)}%`);
      if (t < 1 && from !== fraction) frame = requestAnimationFrame(draw);
    }
    draw(start);
    return () => cancelAnimationFrame(frame);
  }, [fraction, graphic]);

  const current = data[selected];
  if (!current) return null;

  const choose = (i) => {
    const next = clamp(i, n);
    if (selected === next) return;
    if (index === undefined) setCursor(next);
    onIndexChange?.(next, data[next]);
  };

  const point = (e) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    if (bounds.width) choose(((n - 1) * (e.clientX - bounds.left)) / bounds.width);
  };

  const value = formatValue(current.value);
  const prev = data[selected - 1]?.value;
  const delta = prev > 0 ? ((current.value - prev) / prev) * 100 : null;
  const scale = [graphic.top, graphic.top / 2, 0];
  const labels = [...new Set([0, Math.floor(n / 2), n - 1])];

  return (
    <div
      className={`max-w-full select-none rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-[22px] pb-[18px] pt-[20px] text-[14px] leading-[20px] tracking-[-.02em] text-[var(--text-primary)] tabular-nums shadow-[0_4px_16px_rgba(0,0,0,0.06)] ${className}`}
      style={{
        width,
        '--ac-ink': color,
        '--ac-x': `${fraction * 100}%`,
        '--ac-y': `${graphic.sampleY(fraction)}%`
      }}
    >
      <div className="flex items-center justify-between gap-[12px]">
        <span className="flex items-center gap-[8px] text-[13px] font-semibold leading-[22px] text-[var(--text-primary)]">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            aria-hidden="true"
            className="text-[var(--text-secondary)]"
          >
            <path d="M2 12V9m4 3V4m4 8V7m4 5V2" />
          </svg>
          {label}
        </span>
        {showDelta && delta !== null && (
          <span
            className="inline-flex items-center gap-[5px] rounded-[8px] bg-[var(--sunken)] px-[8px] py-[3px] text-[12px] font-semibold leading-[16px] tracking-[-.01em] text-[var(--text-secondary)] data-[up=true]:text-[var(--text-primary)]"
            data-up={delta >= 0}
            title={`${delta.toFixed(1)}% from the previous sample`}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              style={{ transform: delta < 0 ? 'scaleY(-1)' : undefined }}
            >
              <path d={delta === 0 ? 'M2 8h12' : 'M1.5 11.5 6 7l3 3 5.5-6M10 4h4.5v4.5'} />
            </svg>
            {delta > 0 ? '+' : ''}
            {delta.toFixed(1)}%
          </span>
        )}
      </div>
      <div className="mb-[22px] mt-[6px] flex flex-wrap items-baseline gap-[8px]" aria-hidden="true">
        <Readout index={selected} text={value} measure={measure} />
        {unit && <span className="text-[13px] text-[var(--text-secondary)]">{unit}</span>}
      </div>
      <div className="mb-[35px] flex gap-[13px] text-[11px] leading-[14px] tracking-[-.01em]">
        <div
          role="slider"
          aria-label={label}
          aria-valuetext={`${current.label}, ${value} ${unit}`}
          aria-valuenow={selected}
          aria-valuemin={0}
          aria-valuemax={n - 1}
          tabIndex={0}
          className="group relative min-w-0 flex-1 cursor-crosshair touch-pan-y rounded-[4px] outline-offset-[5px] [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          style={{ height }}
          ref={plot}
          data-engaged={engaged}
          onKeyDown={(e) => {
            const page = Math.max(1, Math.floor(n / 10));
            const map = {
              ArrowLeft: selected - 1,
              ArrowDown: selected - 1,
              ArrowUp: selected + 1,
              ArrowRight: selected + 1,
              Home: 0,
              End: n - 1,
              PageUp: selected + page,
              PageDown: selected - page
            };
            if (Object.prototype.hasOwnProperty.call(map, e.key)) {
              e.preventDefault();
              choose(map[e.key]);
            }
          }}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setEngaged(true);
          }}
          onPointerMove={(e) => {
            if (e.pointerType === 'mouse' || e.currentTarget.hasPointerCapture(e.pointerId)) point(e);
          }}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            e.currentTarget.focus({ preventScroll: true });
            setEngaged(true);
            point(e);
          }}
          onPointerLeave={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) setEngaged(false);
          }}
          onLostPointerCapture={(e) => {
            if (e.pointerType !== 'mouse' || !e.currentTarget.matches(':hover')) setEngaged(false);
          }}
          onFocus={(e) => {
            if (e.currentTarget.matches(':focus-visible')) setEngaged(true);
          }}
          onBlur={() => setEngaged(false)}
        >
          {showGrid &&
            scale.map((_, i) => (
              <span
                aria-hidden="true"
                key={i}
                className="absolute inset-x-0 h-px bg-[repeating-linear-gradient(90deg,currentColor_0_3px,transparent_3px_7px)] opacity-[.15]"
                style={{ top: `${i * 50}%` }}
              />
            ))}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 block size-full overflow-visible"
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
            fill="none"
          >
            <defs>
              <linearGradient id={id} x1="0" x2="0" y1="0" y2="100" gradientUnits="userSpaceOnUse">
                <stop stopColor="var(--ac-ink)" stopOpacity=".28" />
                <stop offset="1" stopColor="var(--ac-ink)" stopOpacity=".015" />
              </linearGradient>
            </defs>
            <path
              d={graphic.d}
              vectorEffect="non-scaling-stroke"
              stroke="currentColor"
              opacity=".2"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <g style={{ clipPath: 'inset(-10% calc(100% - var(--ac-x)) -10% -1%)' }}>
              <path d={`${graphic.d}L1000 100H0Z`} fill={`url(#${id})`} />
              <path
                d={graphic.d}
                vectorEffect="non-scaling-stroke"
                stroke="var(--ac-ink)"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </svg>
          <div
            className="pointer-events-none absolute -bottom-[6px] -top-[5px] left-[var(--ac-x)] w-px -translate-x-1/2 bg-[linear-gradient(transparent,var(--ac-ink)_32%,var(--ac-ink)_68%,transparent)] opacity-[.64]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute left-[var(--ac-x)] top-[var(--ac-y)] size-[10px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--ac-ink)] shadow-[0_0_0_2px_var(--surface),0_0_0_6px_color-mix(in_srgb,var(--ac-ink)_18%,transparent)] motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-data-[engaged=true]:scale-125"
            aria-hidden="true"
          />
          {showRange &&
            labels.map((i) => {
              const at = n === 1 ? 0.5 : i / (n - 1);
              return (
                <span
                  aria-hidden="true"
                  data-tick={at}
                  className="pointer-events-none absolute top-[calc(100%+13px)] max-w-[26%] truncate py-[4px] text-[var(--text-secondary)]"
                  key={i}
                  style={{ left: `${at * 100}%`, transform: `translateX(-${at * 100}%)`, opacity: 0 }}
                >
                  {data[i].label}
                </span>
              );
            })}
          <span
            data-stamp=""
            className="pointer-events-none absolute left-[clamp(12px,var(--ac-x),100%_-_12px)] top-[calc(100%+13px)] min-w-[49px] max-w-[42%] -translate-x-1/2 truncate rounded-[7px] bg-[var(--text-primary)] px-[7px] py-[4px] text-center font-semibold text-[var(--bg)]"
            aria-hidden="true"
          >
            {current.label}
          </span>
        </div>
        {showGrid && (
          <div
            className="-my-[7px] flex flex-col justify-between text-end text-[var(--text-secondary)]"
            aria-hidden="true"
          >
            {scale.map((v, i) => (
              <span key={i}>{compact.format(v)}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
