import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronDown, Copy, Pencil, Share2, Trash2 } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]';

const ACTIONS = [
  { id: 'rename', label: 'Rename board', icon: Pencil },
  { id: 'duplicate', label: 'Duplicate specimen', icon: Copy },
  { id: 'share', label: 'Share link', icon: Share2 },
  { id: 'delete', label: 'Remove entry', icon: Trash2, strong: true },
];

/**
 * GlassDropdownMenu — liquid glass dropdown menu swelling out of its trigger
 * on an optical bridge neck with staggered action arrival and keyboard Esc close.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassDropdownMenu({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [lastAction, setLastAction] = useState('');
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const pick = (label) => {
    setLastAction(label);
    setOpen(false);
  };

  return (
    <div ref={wrapRef} className={`relative flex min-h-[280px] w-full max-w-[360px] flex-col items-center justify-start pt-4 ${className}`}>
      {/* Fine specimen grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          maskImage: 'radial-gradient(circle at center, #000 35%, transparent 82%)',
          WebkitMaskImage: 'radial-gradient(circle at center, #000 35%, transparent 82%)',
        }}
      />

      <motion.button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        whileTap={reduceMotion ? undefined : { scale: 0.96 }}
        className={`relative z-20 inline-flex h-12 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/78 px-6 text-[14px] font-semibold text-[var(--text-primary)] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.48),0_12px_28px_-14px_rgba(0,0,0,0.4)] transition-colors hover:bg-[var(--elevated)]/90 ${FOCUS}`}
      >
        Actions
        <ChevronDown className={`h-4 w-4 text-[var(--text-secondary)] transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="neck-menu"
            role="menu"
            aria-label="Board actions"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scaleY: 0.65, scaleX: 0.86, y: -12 }}
            animate={{ opacity: 1, scaleY: 1, scaleX: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scaleY: 0.72, scaleX: 0.88, y: -10, transition: { duration: 0.14 } }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            style={{ transformOrigin: 'top center' }}
            className="relative z-10 mt-2.5 w-[228px] rounded-[24px] border border-[var(--border-strong)] bg-[var(--surface)]/82 p-1.5 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_22px_48px_-18px_rgba(0,0,0,0.45)]"
          >
            {/* Optical bridge droplet connecting button & menu */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-1/2 h-2.5 w-8 -translate-x-1/2 rounded-full bg-[var(--surface)]/85 border-x border-t border-[var(--border-strong)]"
            />
            {ACTIONS.map((item, i) => {
              const Icon = item.icon;
              return (
                <React.Fragment key={item.id}>
                  {item.strong && <div className="my-1 h-px bg-[var(--border)]" role="separator" />}
                  <motion.button
                    type="button"
                    role="menuitem"
                    initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduceMotion ? 0 : i * 0.03 }}
                    onClick={() => pick(item.label)}
                    className={`flex w-full cursor-pointer items-center gap-2.5 rounded-2xl px-3 py-2 text-left text-[13px] font-semibold transition-colors ${
                      item.strong
                        ? 'text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--component-accent,#007aff)]/12 hover:text-[var(--component-accent,#007aff)]'
                    } ${FOCUS}`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </motion.button>
                </React.Fragment>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {lastAction && !open && (
        <p className="relative z-10 mt-6 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1 text-[11px] font-semibold text-[var(--text-secondary)] backdrop-blur-md">
          <Check className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" />
          Ran: {lastAction}
        </p>
      )}
    </div>
  );
}
