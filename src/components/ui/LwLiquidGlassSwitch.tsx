// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
export function LwLiquidGlassSwitch() {
  const [on, setOn] = useState(true);
  return <button type="button" role="switch" aria-checked={on} onClick={() => setOn(v => !v)} className={`relative h-9 w-16 rounded-full border border-white/25 p-1 backdrop-blur-xl transition-colors ${on ? 'bg-[#0071eb]' : 'bg-neutral-500/30'}`}><span className={`block h-7 w-7 rounded-full bg-white shadow-md transition-transform ${on ? 'translate-x-7' : 'translate-x-0'}`} /></button>;
}
export default LwLiquidGlassSwitch;