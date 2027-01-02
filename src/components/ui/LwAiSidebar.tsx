// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
import { MessageSquare, Plus } from 'lucide-react';
const THREADS = ['Monochrome token audit', 'Cat badge pixel grid', 'Liquid slide spring'];
export function AiSidebar() {
  const [active, setActive] = useState(THREADS[0]);
  return (
    <aside className="w-[230px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3">
      <div className="mb-3 flex items-center justify-between px-1">
        <span className="text-[13px] font-semibold text-[var(--text-primary)]">Flawik Chat</span>
        <button type="button" aria-label="New thread" className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--sunken)]"><Plus className="h-3.5 w-3.5" /></button>
      </div>
      <div className="space-y-1">
        {THREADS.map(t => (
          <button key={t} type="button" onClick={() => setActive(t)}
            className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[12px] transition-colors ${active === t ? 'bg-[var(--component-accent-fill)]/12 font-semibold text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:bg-[var(--sunken)]'}`}>
            <MessageSquare className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{t}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}
export default AiSidebar;