import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutLiquidGauge — circular SVG wave gauge rising and falling smoothly
 * with a live range slider and continuous wave phase motion.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutLiquidGauge({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [level, setLevel] = useState(64);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const id = setInterval(() => setPhase((p) => (p + 0.18) % (Math.PI * 2)), 45);
    return () => clearInterval(id);
  }, [reduceMotion]);

  const S = 148;
  const fillY = S - (level / 100) * (S - 16) - 8;
  const wavePath = (() => {
    const pts = [];
    for (let x = 0; x <= S; x += 6) {
      const y = fillY + Math.sin(x * 0.055 + phase) * 5.5;
      pts.push(`${x === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`);
    }
    return `${pts.join(' ')} L ${S} ${S} L 0 ${S} Z`;
  })();

  return (
    <div className={`w-full max-w-[340px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-[148px] w-[148px]">
          <svg viewBox={`0 0 ${S} ${S}`} className="h-full w-full" role="img" aria-label={`Liquid gauge at ${level}%`}>
            <defs>
              <clipPath id="liquidGaugeClip">
                <circle cx={S / 2} cy={S / 2} r={S / 2 - 6} />
              </clipPath>
            </defs>
            <circle cx={S / 2} cy={S / 2} r={S / 2 - 4} fill="var(--sunken)" stroke="var(--border-strong)" strokeWidth="2" />
            <g clipPath="url(#liquidGaugeClip)">
              <path d={wavePath} fill="#007AFF" fillOpacity="0.28" />
              <path d={wavePath} fill="#007AFF" fillOpacity="0.85" transform="translate(0, 6)" />
            </g>
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-[28px] font-semibold leading-none tabular-nums text-[var(--text-primary)] drop-shadow-xs">
              {level}%
            </span>
            <span className="mt-1 text-[11px] font-semibold text-[var(--text-secondary)]">Bowl level</span>
          </div>
        </div>

        <label htmlFor="gauge-slider" className="flex w-full items-center gap-3">
          <span className="text-[12px] text-[var(--text-secondary)]">Fill</span>
          <input
            id="gauge-slider"
            type="range"
            min={0}
            max={100}
            value={level}
            onChange={(e) => setLevel(Number(e.target.value))}
            className={`h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[var(--sunken)] accent-[var(--component-accent)] ${FOCUS}`}
          />
        </label>

        <div className="flex w-full justify-between gap-1.5">
          {[15, 50, 82, 100].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setLevel(v)}
              className={`flex-1 rounded-xl py-1 font-mono text-[11px] font-semibold transition-colors ${
                level === v ? 'bg-[var(--component-accent-fill)] text-white' : 'bg-[var(--sunken)] text-[var(--text-secondary)]'
              } ${FOCUS}`}
            >
              {v}%
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
