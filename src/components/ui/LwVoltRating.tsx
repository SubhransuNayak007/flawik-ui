// Original Flawik implementation crafted from the public Lightswind concept description (MIT).
import React, { useState } from 'react';
import { Zap } from 'lucide-react';
export function LwVoltRating() {
  const [n, setN] = useState(4);
  return <div className="inline-flex gap-1.5">{[1,2,3,4,5].map(i => <button key={i} type="button" onClick={() => setN(i)} aria-label={`Rate ${i}`} className={`rounded-lg p-1.5 ${i<=n?'bg-[var(--component-accent-fill)] text-white':'bg-[var(--sunken)] text-[var(--text-subtle)]'}`}><Zap className="h-4 w-4" /></button>)}</div>;
}
export default LwVoltRating;