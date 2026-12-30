import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy } from 'lucide-react';

const CMD = 'npx flawik add glass-date-reel';

/**
 * CultCopyButton — crisp icon-swapping copy button with spring checkmark
 * confirmation and monospace command readout.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultCopyButton({ className = '' }) {
  const [copied, setCopied] = useState(false);

  const runCopy = () => {
    navigator.clipboard?.writeText(CMD).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    }).catch(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    });
  };

  return (
    <div className={`flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] py-2 pl-4 pr-2 ${className}`}>
      <code className="font-mono text-[12px] text-[var(--text-primary)]">{CMD}</code>
      <button
        type="button"
        onClick={runCopy}
        aria-label={copied ? 'Copied command' : 'Copy command'}
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl bg-[var(--sunken)] text-[var(--text-primary)] transition-colors hover:bg-[var(--border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span key="ok" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }} transition={{ duration: 0.14 }}>
              <Check className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
            </motion.span>
          ) : (
            <motion.span key="copy" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.4, opacity: 0 }} transition={{ duration: 0.14 }}>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}
