// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
export function LwComponentShowcase() {
  const [tab, setTab] = useState<'preview' | 'code'>('preview');
  return (
    <div className="w-full max-w-[340px] overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-3 py-2">
        <span className="text-[12px] font-semibold text-[var(--text-primary)]">Specimen</span>
        <div className="flex gap-1 rounded-lg bg-[var(--sunken)] p-0.5">
          {(['preview', 'code'] as const).map((t) => (
            <button key={t} type="button" onClick={() => setTab(t)} className={`rounded-md px-2 py-0.5 text-[10px] font-medium capitalize ${tab === t ? 'bg-[var(--surface)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-subtle)]'}`}>{t}</button>
          ))}
        </div>
      </div>
      <div className="grid h-[100px] place-items-center p-4">
        {tab === 'preview' ? <span className="rounded-full bg-[var(--component-accent-fill)] px-4 py-1.5 text-[12px] font-semibold text-white">Live UI</span> : <code className="font-mono text-[11px] text-[var(--text-secondary)]">&lt;Specimen /&gt;</code>}
      </div>
    </div>
  );
}
export default LwComponentShowcase;
