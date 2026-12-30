import React, { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * GlassTuner — live liquid glass optics lab tuning blur, rim sheen, opacity,
 * saturation, and bend mode (`radial`, `edge`, `bezel`) with CSS var export.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassTuner({ className = '' }) {
  const [blur, setBlur] = useState(14);
  const [opacity, setOpacity] = useState(0.55);
  const [sat, setSat] = useState(1.45);
  const [rim, setRim] = useState(0.55);
  const [mode, setMode] = useState('radial');
  const [copied, setCopied] = useState(false);

  const cssOutput = useMemo(
    () =>
      `backdrop-filter: blur(${blur}px) saturate(${sat.toFixed(2)}); background: rgba(255,255,255,${opacity.toFixed(2)}); /* bend: ${mode} */`,
    [blur, sat, opacity, mode]
  );

  const copy = () => {
    navigator.clipboard?.writeText(cssOutput).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  const reset = () => {
    setBlur(14);
    setOpacity(0.55);
    setSat(1.45);
    setRim(0.55);
    setMode('radial');
  };

  return (
    <div className={`w-full max-w-[460px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-center justify-between pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Glass Optics Tuner</p>
          <p className="text-[11px] text-[var(--text-secondary)]">Adjust refraction parameters live</p>
        </div>
        <button
          type="button"
          onClick={reset}
          aria-label="Reset tuner values"
          className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] ${FOCUS}`}
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      <div
        className="relative flex h-[142px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)]"
        style={{
          background:
            'radial-gradient(circle at 22% 30%, #0071EB 0%, transparent 46%), radial-gradient(circle at 80% 70%, #E5E5E5 0%, transparent 42%), #0A0A0A',
        }}
      >
        <div
          className={`w-[248px] p-4 text-white border ${mode === 'bezel' ? 'rounded-full text-center' : 'rounded-2xl'}`}
          style={{
            backdropFilter: `blur(${blur}px) saturate(${sat})`,
            WebkitBackdropFilter: `blur(${blur}px) saturate(${sat})`,
            backgroundColor: `rgba(255,255,255,${Math.min(0.6, opacity * 0.42)})`,
            borderColor: `rgba(255,255,255,${Math.min(0.85, rim)})`,
            boxShadow: `inset 0 1px 0 rgba(255,255,255,${rim}), 0 16px 34px -14px rgba(0,0,0,0.6)`,
          }}
        >
          <p className="text-[14px] font-semibold">Live glass preview</p>
          <p className="mt-0.5 font-mono text-[10px] text-white/80">
            {blur}px blur, {sat.toFixed(1)}x sat, {mode}
          </p>
        </div>
      </div>

      <div className="mt-3 flex gap-1 rounded-xl bg-[var(--sunken)] p-1">
        {['radial', 'edge', 'bezel'].map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => setMode(m)}
            className={`flex-1 cursor-pointer rounded-lg py-1 text-[11px] font-semibold capitalize transition-colors ${
              mode === m ? 'bg-[var(--surface)] text-[var(--component-accent,#007aff)] shadow-xs' : 'text-[var(--text-secondary)]'
            } ${FOCUS}`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="mt-3 space-y-2">
        {[
          { id: 'gt-blur', label: 'Blur', val: blur, min: 0, max: 32, step: 1, fmt: `${blur}px`, set: setBlur },
          { id: 'gt-op', label: 'Frost', val: opacity, min: 0.1, max: 1, step: 0.05, fmt: opacity.toFixed(2), set: setOpacity },
          { id: 'gt-sat', label: 'Saturate', val: sat, min: 0.6, max: 2.4, step: 0.05, fmt: `${sat.toFixed(2)}x`, set: setSat },
          { id: 'gt-rim', label: 'Rim sheen', val: rim, min: 0.1, max: 0.9, step: 0.05, fmt: rim.toFixed(2), set: setRim },
        ].map((c) => (
          <label key={c.id} htmlFor={c.id} className="grid grid-cols-[72px_minmax(0,1fr)_44px] items-center gap-2">
            <span className="text-[12px] text-[var(--text-secondary)]">{c.label}</span>
            <input
              id={c.id}
              type="range"
              min={c.min}
              max={c.max}
              step={c.step}
              value={c.val}
              onChange={(e) => c.set(Number(e.target.value))}
              className={`h-1.5 cursor-pointer appearance-none rounded-full bg-[var(--sunken)] accent-[var(--component-accent,#007aff)] ${FOCUS}`}
            />
            <span className="text-right font-mono text-[10px] tabular-nums text-[var(--text-primary)]">{c.fmt}</span>
          </label>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-2">
        <code className="truncate font-mono text-[10px] text-[var(--text-secondary)]">{cssOutput}</code>
        <button
          type="button"
          onClick={copy}
          className={`flex shrink-0 cursor-pointer items-center gap-1 rounded-lg bg-[var(--surface)] px-2 py-1 text-[11px] font-semibold text-[var(--text-primary)] ${FOCUS}`}
        >
          {copied ? <Check className="h-3 w-3 text-[var(--component-accent,#007aff)]" /> : <Copy className="h-3 w-3" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  );
}
