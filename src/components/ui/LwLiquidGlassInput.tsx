// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
export function LwLiquidGlassInput() {
  const [v, setV] = useState('');
  return <input value={v} onChange={e => setV(e.target.value)} placeholder="Type on glass..." className="w-full max-w-[280px] rounded-xl border border-[var(--border-strong)] bg-[var(--surface)]/70 px-3.5 py-2.5 text-[13px] text-[var(--text-primary)] backdrop-blur-xl placeholder:text-[var(--text-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)]" />;
}
export default LwLiquidGlassInput;