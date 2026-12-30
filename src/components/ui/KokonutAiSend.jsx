import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Send } from 'lucide-react';

/**
 * KokonutAiSend — kinetic send pill launching its paper-plane icon
 * across the surface before settling on confirmation.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiSend({ className = '' }) {
  const [sent, setSent] = useState(false);

  const trigger = () => {
    if (sent) return;
    setSent(true);
    setTimeout(() => setSent(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={trigger}
      className={`inline-flex h-11 min-w-[156px] cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full px-6 text-[13px] font-semibold text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
        sent ? 'bg-[var(--accent)] text-[var(--accent-contrast)]' : 'bg-[var(--component-accent-fill,#0071eb)]'
      } ${className}`}
    >
      <motion.span animate={{ x: sent ? 0 : 0, scale: sent ? 1.1 : 1 }} transition={{ type: 'spring', stiffness: 420, damping: 22 }}>
        {sent ? <Check className="h-4 w-4" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
      </motion.span>
      <span>{sent ? 'Sent' : 'Send prompt'}</span>
    </button>
  );
}
