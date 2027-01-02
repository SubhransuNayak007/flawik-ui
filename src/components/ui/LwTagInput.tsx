// Original Flawik implementation crafted from the public Lightswind concept description (MIT).
import React, { useState } from 'react';
export function LwTagInput() {
  const [tags, setTags] = useState(['Miso', 'Flawik']);
  const [val, setVal] = useState('');
  const add = () => { if (!val.trim()) return; setTags(t => [...t, val.trim()]); setVal(''); };
  return (
    <div className="flex w-full max-w-[320px] flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-2">
      {tags.map(t => <button key={t} type="button" onClick={() => setTags(s => s.filter(x => x !== t))} className="rounded-full bg-[var(--sunken)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-primary)]">{t} ×</button>)}
      <input value={val} onChange={e => setVal(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); add(); } }} placeholder="Add tag..." className="min-w-[80px] flex-1 bg-transparent px-1 text-[12px] text-[var(--text-primary)] focus:outline-none" />
    </div>
  );
}
export default LwTagInput;