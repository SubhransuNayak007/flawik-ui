// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
import { Check } from 'lucide-react';
export function LwLiquidGlassCheckbox() {
  const [checked, setChecked] = useState(true);
  return <button type="button" role="checkbox" aria-checked={checked} onClick={() => setChecked(v => !v)} className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border backdrop-blur-xl transition-colors ${checked ? 'border-[#007aff] bg-[#0071eb] text-white' : 'border-[var(--border-strong)] bg-[var(--surface)]/60 text-transparent'}`}><Check className="h-4 w-4" /></button>;
}
export default LwLiquidGlassCheckbox;