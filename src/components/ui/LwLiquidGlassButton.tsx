// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
export function LwLiquidGlassButton() {
  const [count, setCount] = useState(0);
  return <button type="button" onClick={() => setCount(c => c + 1)} className="rounded-full border border-white/30 bg-[#0071eb]/85 px-5 py-2.5 text-[13px] font-semibold text-white shadow-lg backdrop-blur-xl transition-transform hover:scale-[1.02] active:scale-[0.98]">Button ({count})</button>;
}
export default LwLiquidGlassButton;