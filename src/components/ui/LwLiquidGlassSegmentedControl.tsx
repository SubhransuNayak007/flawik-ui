// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
const OPTS = ['Home', 'Library', 'Tokens', 'Icons'];
export function LwLiquidGlassSegmentedControl() {
  const [active, setActive] = useState(OPTS[0]);
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/65 p-1 backdrop-blur-xl shadow-md">
      {OPTS.map(o => (
        <button key={o} type="button" onClick={() => setActive(o)} className="relative rounded-full px-3.5 py-1.5 text-[12px] font-medium">
          {active === o && <motion.span layoutId="liquid-glass-segmented-control-pill" className="absolute inset-0 rounded-full bg-[var(--component-accent-fill)]" />}
          <span className={`relative z-10 ${active === o ? 'text-white' : 'text-[var(--text-secondary)]'}`}>{o}</span>
        </button>
      ))}
    </div>
  );
}
export default LwLiquidGlassSegmentedControl;