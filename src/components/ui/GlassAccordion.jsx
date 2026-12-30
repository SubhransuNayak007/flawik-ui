import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';

/**
 * GlassAccordion — stack of frosted liquid glass pills that smoothly expand
 * into cards on click.
 * Adapted from bilalgursen/liquid-glass & liquefy-ui (MIT).
 */
export default function GlassAccordion({ items = [], defaultOpen = 0, className = '' }) {
  const [openIdx, setOpenIdx] = useState(defaultOpen);
  const reduceMotion = useReducedMotion();

  return (
    <div className={`flex w-full max-w-[420px] flex-col gap-2.5 ${className}`}>
      {items.map((item, idx) => {
        const open = openIdx === idx;
        return (
          <div
            key={item.title}
            className={`overflow-hidden border backdrop-blur-xl transition-[border-radius,border-color,background-color,box-shadow] duration-200 ${
              open
                ? 'rounded-[24px] border-[var(--border-strong)] bg-[var(--surface)] shadow-[0_14px_34px_-18px_rgba(0,0,0,0.38)]'
                : 'rounded-full border-[var(--border)] bg-[var(--surface)]/65 hover:border-[var(--border-strong)]'
            }`}
          >
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpenIdx(open ? -1 : idx)}
              className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-3.5 text-left text-[14px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              <span>{item.title}</span>
              <Plus
                className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                  open ? 'rotate-45 text-[var(--component-accent,#007aff)]' : 'text-[var(--text-subtle)]'
                }`}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-4 text-[13.5px] leading-[1.55] text-[var(--text-secondary)]">
                    {item.body}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
