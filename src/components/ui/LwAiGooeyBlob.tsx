// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
export function AiGooeyBlob() {
  const [thinking, setThinking] = useState(true);
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[var(--border)] bg-neutral-950">
        {thinking ? [0, 1, 2, 3].map(i => (
          <motion.span key={i} animate={{ rotate: 360 }} transition={{ duration: 2.2, repeat: Infinity, ease: 'linear', delay: i * 0.14 }}
            className="absolute h-20 w-20">
            <span className={`block h-5 w-5 rounded-full ${i === 0 ? 'bg-[#007aff]' : 'bg-neutral-200'}`} />
          </motion.span>
        )) : (
          <motion.div animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 2, repeat: Infinity }}
            className="h-16 w-16 rounded-full border-4 border-[#4da3ff] bg-transparent shadow-lg" />
        )}
      </div>
      <button type="button" onClick={() => setThinking(v => !v)} className="rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 text-[12px] font-medium text-[var(--text-primary)]">
        Mode: {thinking ? 'Thinking beads' : 'Listening ring'}
      </button>
    </div>
  );
}
export default AiGooeyBlob;