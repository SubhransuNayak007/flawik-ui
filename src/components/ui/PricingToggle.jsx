import React, { useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * PricingToggle — clean monthly/yearly billing card switcher adapted from
 * serafimcloud/21st & shadcn-labs/startercn (MIT).
 */
export default function PricingToggle({ className = '' }) {
  const [yearly, setYearly] = useState(true);
  const id = useId();
  const reduceMotion = useReducedMotion();

  return (
    <div className={`flex w-full max-w-[340px] flex-col items-center gap-5 rounded-[26px] border border-[var(--border-strong)] bg-[var(--surface)] p-6 text-center shadow-[0_14px_34px_-18px_rgba(0,0,0,0.28)] ${className}`}>
      <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--sunken)] p-1">
        {[
          { k: false, label: 'Monthly' },
          { k: true, label: 'Yearly' },
        ].map((opt) => {
          const active = yearly === opt.k;
          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => setYearly(opt.k)}
              aria-pressed={active}
              className={`relative cursor-pointer rounded-full px-4 py-1.5 text-[12.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
                active ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId={`ptog-${id}`}
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[var(--surface)] shadow-xs"
                />
              )}
              <span className="relative z-10">{opt.label}</span>
            </button>
          );
        })}
      </div>

      <div>
        <p className="font-mono text-[40px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-[var(--text-primary)]">
          ${yearly ? '0' : '0'}
        </p>
        <p className="mt-2 text-[13px] text-[var(--text-secondary)]">
          Free &amp; MIT licensed {yearly ? 'forever' : 'every month'}
        </p>
      </div>
    </div>
  );
}
