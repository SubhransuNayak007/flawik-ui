import React, { useState } from 'react';

const MODES = [
  { id: 'ssr', label: 'Streaming', latency: '18ms' },
  { id: 'isr', label: 'Cached', latency: '4ms' },
  { id: 'edge', label: 'Edge', latency: '9ms' },
];

/**
 * CultIllustrationFluidRendering — rendering pipeline stage diagram with mode selector.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultIllustrationFluidRendering({ className = '' }) {
  const [mode, setMode] = useState('ssr');
  const active = MODES.find((m) => m.id === mode) || MODES[0];

  return (
    <div
      className={`w-full max-w-[380px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <span className="text-[13px] font-semibold text-[var(--text-primary)]">Fluid Rendering</span>
        <span className="font-mono text-[11px] font-semibold text-[var(--component-accent,#007AFF)] tabular-nums">
          {active.latency}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[var(--sunken)] p-1">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={m.id === mode}
            onClick={() => setMode(m.id)}
            className={`rounded-lg py-1.5 text-[11.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
              m.id === mode
                ? 'bg-[var(--surface)] text-[var(--component-accent,#007AFF)] shadow-xs'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-1.5">
        {[1, 2, 3, 4].map((bar) => (
          <div
            key={bar}
            className={`h-2 flex-1 rounded-full ${
              bar <= (mode === 'isr' ? 1 : mode === 'edge' ? 2 : 4)
                ? 'bg-[var(--component-accent,#007AFF)]'
                : 'bg-[var(--sunken)]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
