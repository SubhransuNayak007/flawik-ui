// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
export function LwFallingSections() {
  const [key, setKey] = useState(0);
  return (
    <div className="w-full max-w-[320px] space-y-2">
      <div className="space-y-1.5" key={key}>
        {['Header', 'Feature Rail', 'Gallery Grid', 'Footer'].map((s, i) => (
          <motion.div key={s} initial={{ y: -24, opacity: 0, rotate: i % 2 ? 2 : -2 }} animate={{ y: 0, opacity: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: i * 0.08 }}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-[12px] font-medium text-[var(--text-primary)]">{s}</motion.div>
        ))}
      </div>
      <button type="button" onClick={() => setKey((k) => k + 1)} className="rounded-full bg-[var(--sunken)] px-3 py-1 text-[11px] font-medium text-[var(--text-primary)]">Replay drop</button>
    </div>
  );
}
export default LwFallingSections;
