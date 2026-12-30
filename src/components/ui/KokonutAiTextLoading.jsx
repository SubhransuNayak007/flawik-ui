import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PHRASES = ['Reading cat index...', 'Checking sunbeam map...', 'Drafting summary...', 'Almost ready...'];

/**
 * KokonutAiTextLoading — cycling shimmer status label for async AI
 * reasoning or streaming preparation states.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiTextLoading({ className = '' }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % PHRASES.length), 1900);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={`flex h-14 w-full max-w-[280px] items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 ${className}`} role="status">
      <AnimatePresence mode="wait">
        <motion.span
          key={idx}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: [0.55, 1, 0.55], y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.9 }}
          className="text-[13.5px] font-semibold text-[var(--component-accent,#007aff)]"
        >
          {PHRASES[idx]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
