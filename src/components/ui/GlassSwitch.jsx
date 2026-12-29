import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * GlassSwitch — elastic liquid glass toggle switch with spring-stretch thumb
 * and frosted specular border.
 * Adapted from bilalgursen/liquid-glass & liquefy-ui (MIT).
 */
export default function GlassSwitch({ checked = false, onChange, label, className = '' }) {
  const reduceMotion = useReducedMotion();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange?.(!checked)}
      className={`group inline-flex cursor-pointer items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--component-accent,#007aff)] rounded-full ${className}`}
    >
      <span
        className={`relative flex h-9 w-[62px] items-center rounded-full border p-1 transition-colors duration-200 backdrop-blur-xl ${
          checked
            ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] shadow-[inset_0_2px_6px_rgba(0,0,0,0.2)]'
            : 'border-[var(--border-strong)] bg-[var(--sunken)] shadow-[inset_0_2px_6px_rgba(0,0,0,0.16)]'
        }`}
      >
        <motion.span
          layout
          whileTap={reduceMotion ? undefined : { width: 34 }}
          transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 520, damping: 32 }}
          className={`block h-7 w-7 rounded-full border bg-white shadow-[0_4px_12px_-2px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.9)] ${
            checked ? 'ml-auto border-white/60' : 'border-black/10'
          }`}
        />
      </span>
      {label && (
        <span className="text-[13.5px] font-medium text-[var(--text-primary)]">{label}</span>
      )}
    </button>
  );
}
