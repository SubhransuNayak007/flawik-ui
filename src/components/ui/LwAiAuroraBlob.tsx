// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
const STATES = ['Idle', 'Listening', 'Thinking', 'Speaking'] as const;
export function AiAuroraBlob() {
  const [state, setState] = useState<typeof STATES[number]>('Thinking');
  const dur = state === 'Idle' ? 8 : state === 'Listening' ? 4 : state === 'Thinking' ? 2.4 : 1.6;
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative h-28 w-28 overflow-hidden rounded-full border border-[var(--border-strong)] bg-neutral-950 shadow-xl">
        <motion.div animate={{ rotate: 360, scale: [1, 1.15, 1] }} transition={{ duration: dur, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 opacity-90"
          style={{ background: 'radial-gradient(circle at 30% 35%, #4da3ff, transparent 58%), radial-gradient(circle at 70% 70%, #ffffff, transparent 52%), radial-gradient(circle at 50% 80%, #007aff, transparent 60%)' }} />
        <div className="absolute inset-2 rounded-full border border-white/25 backdrop-blur-sm" />
      </div>
      <div className="flex flex-wrap justify-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1">
        {STATES.map(s => <button key={s} type="button" onClick={() => setState(s)} className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${state === s ? 'bg-[var(--component-accent-fill)] text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}>{s}</button>)}
      </div>
    </div>
  );
}
export default AiAuroraBlob;