// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
const DATA = [{ d: 'M', k: 14 }, { d: 'T', k: 22 }, { d: 'W', k: 18 }, { d: 'T2', k: 31 }, { d: 'F', k: 27 }, { d: 'S', k: 35 }];
export function AiUsageChart() {
  const [idx, setIdx] = useState(5);
  const max = Math.max(...DATA.map(x => x.k));
  return (
    <div className="w-full max-w-[340px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="mb-3 flex items-baseline justify-between">
        <span className="text-[13px] font-semibold text-[var(--text-primary)]">Token usage</span>
        <span className="font-mono text-[12px] text-[var(--component-accent)]">{DATA[idx].k}k tokens</span>
      </div>
      <div className="grid h-[110px] grid-cols-6 items-end gap-2">
        {DATA.map((row, i) => (
          <button key={row.d} type="button" onClick={() => setIdx(i)} className="flex h-full flex-col items-center justify-end gap-1">
            <span className={`w-full rounded-t-md ${i === idx ? 'bg-[var(--component-accent-fill)]' : 'bg-[var(--border-strong)]'}`} style={{ height: `${Math.round((row.k / max) * 100)}%` }} />
            <span className="text-[10px] text-[var(--text-subtle)]">{row.d[0]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
export default AiUsageChart;