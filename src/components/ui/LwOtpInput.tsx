// Original Flawik implementation crafted from the public Lightswind concept description (MIT).
import React, { useState } from 'react';
export function LwOtpInput() {
  const [v, setV] = useState('2048');
  return <div className="flex gap-2">{[0,1,2,3].map(i => <input key={i} maxLength={1} value={v[i]||''} onChange={e => { const a = v.padEnd(4,' ').split(''); a[i]=e.target.value.slice(-1); setV(a.join('').trim()); }} aria-label={`Slot ${i+1}`} className="h-11 w-10 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-center font-mono text-[15px] font-semibold text-[var(--text-primary)]" />)}</div>;
}
export default LwOtpInput;