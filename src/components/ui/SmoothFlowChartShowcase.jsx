import React, { useState } from 'react';
import SmoothFlowChart from './SmoothFlowChart';

export function SmoothFlowChartShowcase() {
  const [status, setStatus] = useState('ready');

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4">
      <div className="w-full max-w-[360px]">
        <SmoothFlowChart
          status={status}
          summary="Cat shelf visits across three reading rooms"
          onRetry={() => setStatus('ready')}
        >
          <div className="space-y-2">
            {[
              { label: 'Miso Room', value: 84 },
              { label: 'Clover Loft', value: 62 },
              { label: 'Biscuit Nook', value: 41 },
            ].map((row) => (
              <div key={row.label} className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="font-semibold text-[var(--text-primary)]">{row.label}</span>
                  <span className="tabular-nums text-[var(--text-secondary)]">{row.value}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--sunken)]">
                  <div
                    className="h-full rounded-full bg-[var(--component-accent-fill,#0071eb)]"
                    style={{ width: `${row.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </SmoothFlowChart>
      </div>
      <div className="flex gap-1.5">
        {['ready', 'loading', 'empty', 'error'].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStatus(s)}
            className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              status === s
                ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
                : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]'
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SmoothFlowChartShowcase;
