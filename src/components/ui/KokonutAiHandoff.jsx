import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

/**
 * KokonutAiHandoff — interactive handoff card transferring context
 * between two specialist agents with clear status feedback.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiHandoff({ className = '' }) {
  const [handed, setHanded] = useState(false);

  return (
    <div className={`w-full max-w-[340px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <span className={`rounded-full px-3 py-1 text-[11.5px] font-semibold ${
          handed ? 'bg-[var(--sunken)] text-[var(--text-secondary)]' : 'bg-[var(--accent)] text-[var(--accent-contrast)]'
        }`}>
          Researcher
        </span>
        <motion.span animate={{ x: handed ? 4 : 0 }} className="text-[var(--component-accent,#007aff)]">
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </motion.span>
        <span className={`rounded-full px-3 py-1 text-[11.5px] font-semibold ${
          handed ? 'bg-[var(--component-accent-fill,#0071eb)] text-white' : 'bg-[var(--sunken)] text-[var(--text-secondary)]'
        }`}>
          Verifier
        </span>
      </div>
      <p className="mt-3 rounded-xl bg-[var(--sunken)] p-3 text-[12px] leading-relaxed text-[var(--text-secondary)]">
        {handed
          ? 'Context transferred: 16 component specs ready for ESLint and colour check.'
          : 'Researcher summarized all upstream MIT tokens. Hand off to Verifier.'}
      </p>
      <button
        type="button"
        onClick={() => setHanded((v) => !v)}
        className="mt-3 w-full cursor-pointer rounded-full bg-[var(--component-accent-fill,#0071eb)] py-1.5 text-[12px] font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        {handed ? 'Return context' : 'Hand off context'}
      </button>
    </div>
  );
}
