// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
import { Mail, MessageSquare } from 'lucide-react';
const CONTACTS = [
  { name: 'Miso', role: 'Window Lead', handle: '@miso' },
  { name: 'Biscuit', role: 'Archive Lead', handle: '@biscuit' },
  { name: 'Nori', role: 'Keyboard Lead', handle: '@nori' },
];
export function LwContactCardStack() {
  const [idx, setIdx] = useState(0);
  const c = CONTACTS[idx];
  return (
    <div className="w-[260px] rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4 shadow-md">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--component-accent-fill)] text-[14px] font-semibold text-white">{c.name[0]}</div>
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">{c.name}</p>
          <p className="text-[11px] text-[var(--text-secondary)]">{c.role} · {c.handle}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
        <div className="flex gap-1.5">
          <button type="button" aria-label="Email" className="rounded-lg border border-[var(--border)] p-1.5 text-[var(--text-secondary)] hover:bg-[var(--sunken)]"><Mail className="h-3.5 w-3.5" /></button>
          <button type="button" aria-label="Message" className="rounded-lg border border-[var(--border)] p-1.5 text-[var(--text-secondary)] hover:bg-[var(--sunken)]"><MessageSquare className="h-3.5 w-3.5" /></button>
        </div>
        <button type="button" onClick={() => setIdx((i) => (i + 1) % CONTACTS.length)} className="rounded-full bg-[var(--sunken)] px-3 py-1 text-[11px] font-medium text-[var(--text-primary)] hover:bg-[var(--border)]">Next</button>
      </div>
    </div>
  );
}
export default LwContactCardStack;
