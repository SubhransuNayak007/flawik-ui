import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * TerminalWindow — animated CLI transcript window stepping lines sequentially.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function TerminalWindow({ lines = [], replayKey = 0, className = '' }) {
  const reduceMotion = useReducedMotion();
  return (
    <div className={`w-full overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 text-neutral-100 shadow-lg ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-neutral-800 px-3.5 py-2.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-neutral-600" />
        <span className="h-2.5 w-2.5 rounded-full bg-neutral-600" />
        <span className="h-2.5 w-2.5 rounded-full bg-neutral-600" />
        <span className="ml-2 font-mono text-[11px] text-neutral-400">terminal</span>
      </div>
      <div key={replayKey} className="space-y-1.5 p-4 font-mono text-[12px] leading-relaxed">
        {lines.map((line, i) => (
          <motion.div
            key={`${line.text}-${i}`}
            initial={reduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: i * 0.28 }}
            className={line.accent ? 'text-[#4DA3FF]' : line.muted ? 'text-neutral-400' : 'text-neutral-100'}
          >
            {line.text}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
