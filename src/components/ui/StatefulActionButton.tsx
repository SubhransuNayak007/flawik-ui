import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Loader2, RotateCcw, Send } from 'lucide-react';

export type ActionState = 'idle' | 'loading' | 'success' | 'error';

export interface StatefulActionButtonProps {
  idleLabel?: string;
  loadingLabel?: string;
  successLabel?: string;
  errorLabel?: string;
  simulateOutcome?: 'success' | 'error';
  onAction?: () => Promise<void> | void;
  className?: string;
}

export default function StatefulActionButton({
  idleLabel = 'Publish snippet',
  loadingLabel = 'Publishing',
  successLabel = 'Published',
  errorLabel = 'Retry publish',
  simulateOutcome = 'success',
  onAction,
  className = '',
}: StatefulActionButtonProps) {
  const [state, setState] = useState<ActionState>('idle');

  const handleClick = async () => {
    if (state === 'loading') return;
    setState('loading');
    try {
      if (onAction) {
        await onAction();
      } else {
        await new Promise((r) => setTimeout(r, 950));
        if (simulateOutcome === 'error') throw new Error('Simulated');
      }
      setState('success');
      window.setTimeout(() => setState('idle'), 1900);
    } catch {
      setState('error');
    }
  };

  const content = {
    idle: { icon: Send, label: idleLabel },
    loading: { icon: Loader2, label: loadingLabel },
    success: { icon: Check, label: successLabel },
    error: { icon: RotateCcw, label: errorLabel },
  }[state];

  const Icon = content.icon;

  return (
    <motion.button
      type="button"
      layout
      onClick={handleClick}
      disabled={state === 'loading'}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 460, damping: 32 }}
      className={`inline-flex h-11 items-center justify-center gap-2 overflow-hidden rounded-full px-5 text-[14px] font-semibold outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${
        state === 'success'
          ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
          : state === 'error'
            ? 'border border-[var(--text-primary)] bg-[var(--surface)] text-[var(--text-primary)]'
            : 'bg-[var(--accent)] text-[var(--accent-contrast)]'
      } ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={state}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 whitespace-nowrap"
        >
          <Icon
            className={`h-4 w-4 ${state === 'loading' ? 'animate-spin motion-reduce:animate-none' : ''}`}
            aria-hidden="true"
          />
          <span>{content.label}</span>
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
