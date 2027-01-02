// Original Flawik implementation crafted from the public Lightswind concept description (MIT).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
const ITEMS = ["Home","Docs","Tokens","Icons"];
export function LwShimmerAccordion() {
  const [active, setActive] = useState(ITEMS[0]);
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1 shadow-sm">
      {ITEMS.map(it => (
        <button key={it} type="button" onClick={() => setActive(it)} className="relative rounded-full px-3 py-1.5 text-[12px] font-medium">
          {active === it && <motion.span layoutId="shimmer-accordion-active" className="absolute inset-0 rounded-full bg-[var(--component-accent-fill)]" />}
          <span className={`relative z-10 ${active === it ? 'text-white' : 'text-[var(--text-secondary)]'}`}>{it}</span>
        </button>
      ))}
    </div>
  );
}
export default LwShimmerAccordion;