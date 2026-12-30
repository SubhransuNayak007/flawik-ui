import React, { useState } from 'react';

/**
 * AiContextMeter — interactive token window meter visualizing AI context budget usage.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function AiContextMeter({ maxTokens = 128000 }) {
  const [used, setUsed] = useState(46000);
  const pct = Math.min(100, Math.round((used / maxTokens) * 100));

  return (
    <div className="w-full max-w-[330px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <div className="flex items-center justify-between text-[13px]">
        <span className="font-semibold text-[var(--text-primary)]">Context window</span>
        <span className="font-mono text-[12px] font-semibold tabular-nums text-[var(--component-accent)]">{pct}%</span>
      </div>
      <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[var(--sunken)]">
        <div
          className="h-full w-full origin-left rounded-full bg-[var(--component-accent)] transition-transform duration-300"
          style={{ transform: `scaleX(${pct / 100})` }}
        />
      </div>
      <div className="mt-2 flex justify-between font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
        <span>{used.toLocaleString()} tokens</span>
        <span>{maxTokens.toLocaleString()} max</span>
      </div>
      <input
        type="range"
        min={0}
        max={maxTokens}
        step={4000}
        value={used}
        aria-label="Simulated token usage"
        onChange={(e) => setUsed(Number(e.target.value))}
        className="mt-4 w-full accent-[#007AFF]"
      />
    </div>
  );
}
