// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
export function LwLiquidGlassInputOtp() {
  const [code, setCode] = useState('4291');
  return <div className="flex gap-2">{[0,1,2,3].map(i => <input key={i} maxLength={1} value={code[i]||''} onChange={e => { const a = code.padEnd(4,' ').split(''); a[i]=e.target.value.slice(-1); setCode(a.join('').trim()); }} aria-label={`Code ${i+1}`} className="h-11 w-10 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)]/70 text-center font-mono text-[15px] font-semibold text-[var(--text-primary)] backdrop-blur-xl" />)}</div>;
}
export default LwLiquidGlassInputOtp;