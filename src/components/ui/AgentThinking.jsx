import React, { useEffect, useState } from 'react';

const DOTS_GRID = 3;
const DOTS_SIZE = 4;
const DOTS_GAP = 2;
const DOTS_TICK_MS = 80;
const DOTS_TRAIL = 0.3;
const DOTS_MIN_OPACITY = 0.14;
const DOTS_PHASE_STEP = 1 / 8;
const DOTS_SEED = [0.55, 0.3, 0.15, 0.85, 0.55, 0.3, 1, 0.85, 0.55];

const STAR_LAYOUT = [
  { x: 50, y: 46, scale: 1 },
  { x: 18, y: 22, scale: 0.55 },
  { x: 82, y: 26, scale: 0.45 },
  { x: 78, y: 76, scale: 0.55 },
  { x: 22, y: 78, scale: 0.4 },
];
const STAR_PATH = 'M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z';
const INFINITY_PATH = 'M28 14C33 5 47 5 47 14C47 23 33 23 28 14C23 5 9 5 9 14C9 23 23 23 28 14Z';

function dotScalar(variant, col, row) {
  const m = DOTS_GRID - 1;
  if (variant === 'wave') {
    return ((col + row) / (2 * m)) * (DOTS_GRID / (DOTS_GRID + 1));
  }
  const center = m / 2;
  return (Math.atan2(row - center, col - center) / (2 * Math.PI) + 1) % 1;
}

function dotOpacities(variant, phase) {
  return Array.from({ length: DOTS_GRID * DOTS_GRID }, (_, i) => {
    const s = dotScalar(variant, i % DOTS_GRID, Math.floor(i / DOTS_GRID));
    const behind = (phase - s + 1) % 1;
    const lit = Math.max(0, 1 - behind / DOTS_TRAIL) ** 1.5;
    return DOTS_MIN_OPACITY + (1 - DOTS_MIN_OPACITY) * lit;
  });
}

function DotsIndicator({ variant }) {
  const [opacities, setOpacities] = useState(DOTS_SEED);

  useEffect(() => {
    if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let phase = 0;
    const id = window.setInterval(() => {
      phase = (phase + DOTS_PHASE_STEP) % 1;
      setOpacities(dotOpacities(variant, phase));
    }, DOTS_TICK_MS);
    return () => window.clearInterval(id);
  }, [variant]);

  return (
    <span
      aria-hidden="true"
      className="grid shrink-0"
      style={{ gridTemplateColumns: `repeat(${DOTS_GRID}, ${DOTS_SIZE}px)`, gap: DOTS_GAP }}
    >
      {opacities.map((opacity, i) => (
        <span
          key={i}
          className="rounded-[1px] bg-current"
          style={{ width: DOTS_SIZE, height: DOTS_SIZE, opacity, transition: 'opacity 220ms ease' }}
        />
      ))}
    </span>
  );
}

function StarsIndicator() {
  return (
    <span aria-hidden="true" className="relative block h-[21px] w-[21px] shrink-0">
      {STAR_LAYOUT.map((star, i) => {
        const size = 14 * star.scale;
        return (
          <svg
            key={i}
            viewBox="0 0 24 24"
            className="fw-at-star absolute"
            style={{
              width: size,
              height: size,
              left: `${star.x}%`,
              top: `${star.y}%`,
              marginLeft: -size / 2,
              marginTop: -size / 2,
              animationDelay: `${(i * 1.4 * 0.7) / STAR_LAYOUT.length}s`,
            }}
          >
            <path d={STAR_PATH} fill="currentColor" />
          </svg>
        );
      })}
    </span>
  );
}

function InfinityIndicator() {
  return (
    <svg aria-hidden="true" viewBox="0 0 56 28" className="-mx-1 h-4 w-8 shrink-0">
      <path d={INFINITY_PATH} fill="none" stroke="currentColor" strokeWidth="2.75" opacity="0.18" />
      <path
        d={INFINITY_PATH}
        pathLength={100}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeDasharray="11 89"
        className="fw-at-comet"
      />
    </svg>
  );
}

function ElapsedTimer() {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const started = performance.now();
    const id = window.setInterval(() => setElapsed((performance.now() - started) / 1000), 100);
    return () => window.clearInterval(id);
  }, []);

  return <span aria-hidden="true" className="font-mono text-[12px] tabular-nums text-[var(--text-subtle)]">{elapsed.toFixed(1)}s</span>;
}

export default function AgentThinking({
  variant = 'wave',
  label = 'Thinking',
  shimmer = true,
  showTimer = true,
  accent = false,
  className = '',
}) {
  return (
    <div
      role="status"
      className={`inline-flex items-center gap-2.5 ${accent ? 'text-[var(--component-accent,#007aff)]' : 'text-[var(--text-primary)]'} ${className}`}
    >
      <style>{css}</style>
      {(variant === 'wave' || variant === 'spin') && <DotsIndicator variant={variant} />}
      {variant === 'stars' && <StarsIndicator />}
      {variant === 'infinity' && <InfinityIndicator />}
      <span
        className={`text-[14px] font-medium tracking-[-0.01em] ${shimmer ? 'fw-at-shimmer' : ''}`}
        style={
          shimmer
            ? { '--at-ink': accent ? 'var(--component-accent, #007aff)' : 'currentColor' }
            : undefined
        }
      >
        {label}
      </span>
      {showTimer && <ElapsedTimer />}
    </div>
  );
}

const css = `
@keyframes fw-at-twinkle {
  0%, 100% { opacity: 0.2; transform: scale(0.75); }
  50% { opacity: 1; transform: scale(1.08); }
}
@keyframes fw-at-comet {
  from { stroke-dashoffset: 0; }
  to { stroke-dashoffset: -100; }
}
@keyframes fw-at-sweep {
  from { background-position: 180% 0; }
  to { background-position: -80% 0; }
}
.fw-at-star { animation: fw-at-twinkle 1.4s ease-in-out infinite; }
.fw-at-comet { animation: fw-at-comet 1.2s linear infinite; }
.fw-at-shimmer {
  background: linear-gradient(
    90deg,
    var(--at-ink, var(--text-primary)) 26%,
    color-mix(in srgb, var(--at-ink, var(--text-primary)) 65%, var(--text-subtle, #737373)) 50%,
    var(--at-ink, var(--text-primary)) 74%
  );
  background-size: 260% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: fw-at-sweep 2.1s linear infinite;
}
@media (prefers-reduced-motion: reduce) {
  .fw-at-star, .fw-at-comet, .fw-at-shimmer { animation: none; }
  .fw-at-shimmer { background: none; color: inherit; }
}
`;
