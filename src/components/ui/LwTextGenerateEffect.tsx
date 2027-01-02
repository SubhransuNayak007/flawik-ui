// Original Flawik implementation crafted from the public Lightswind concept description (MIT).
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
const WORDS = ['Monochrome', 'Precision', 'Interactive', 'Accessible'];
export function LwTextGenerateEffect() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx(i => (i + 1) % WORDS.length), 2200);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="flex flex-col items-center gap-2 p-4">
      <motion.span key={WORDS[idx]} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
        className="text-[28px] font-semibold tracking-tight text-[var(--text-primary)]">{WORDS[idx]}</motion.span>
      <span className="text-[11px] text-[var(--text-subtle)]">Text Generate Effect</span>
    </div>
  );
}
export default LwTextGenerateEffect;