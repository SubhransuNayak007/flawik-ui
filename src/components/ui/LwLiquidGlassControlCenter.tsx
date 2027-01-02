// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
import { Wifi, Bluetooth, Moon, Volume2 } from 'lucide-react';
export function LwLiquidGlassControlCenter() {
  const [on, setOn] = useState([true, true, false, true]);
  const items = [{ l: 'Wi-Fi', I: Wifi }, { l: 'BT', I: Bluetooth }, { l: 'Focus', I: Moon }, { l: 'Audio', I: Volume2 }];
  return (
    <div className="grid w-[220px] grid-cols-2 gap-2 rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)]/65 p-3 backdrop-blur-xl shadow-lg">
      {items.map(({ l, I }, i) => (
        <button key={l} type="button" onClick={() => setOn(s => s.map((v,j) => j===i?!v:v))}
          className={`flex items-center gap-2 rounded-2xl p-2.5 text-[12px] font-medium transition-colors ${on[i] ? 'bg-[var(--component-accent-fill)] text-white' : 'bg-[var(--sunken)] text-[var(--text-secondary)]'}`}>
          <I className="h-4 w-4" />{l}
        </button>
      ))}
    </div>
  );
}
export default LwLiquidGlassControlCenter;