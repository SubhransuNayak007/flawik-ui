import React, { useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Crop, Layers, MousePointer2, Type } from 'lucide-react';

const TOOLS = [
  { id: 'select', label: 'Select', hint: 'Move, align, and resize specimen layers.', icon: MousePointer2 },
  { id: 'crop', label: 'Crop', hint: 'Trim preview canvas to 16:9 or 4:5 ratios.', icon: Crop },
  { id: 'type', label: 'Type', hint: 'Adjust SF Pro Semibold titles and captions.', icon: Type },
  { id: 'layers', label: 'Layers', hint: 'Group, mask, and reorder glass stacks.', icon: Layers },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * GlassTabsVertical — vertical stacked liquid glass tabs dragging the optical
 * lens vertically alongside a live tool detail surface.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassTabsVertical({ className = '' }) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState('select');
  const current = TOOLS.find((t) => t.id === active) || TOOLS[0];

  return (
    <div className={`flex flex-col items-center gap-5 sm:flex-row ${className}`}>
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label="Canvas tools"
        className="flex w-[164px] flex-col gap-1 rounded-[26px] border border-[var(--border-strong)] bg-[var(--sunken)]/85 p-1.5 backdrop-blur-xl shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)]"
      >
        {TOOLS.map(({ id: tid, label, icon: Icon }) => {
          const isAct = tid === active;
          return (
            <button
              key={tid}
              type="button"
              role="tab"
              aria-selected={isAct}
              onClick={() => setActive(tid)}
              className={`relative flex cursor-pointer items-center gap-2.5 rounded-[20px] px-3.5 py-2.5 text-left text-[13px] font-semibold transition-colors ${
                isAct ? 'text-[var(--component-accent,#007aff)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              } ${FOCUS}`}
            >
              {isAct && (
                <motion.span
                  layoutId={`gtabs-vert-${id}`}
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                  className="pointer-events-none absolute inset-0 rounded-[20px] border border-[var(--component-accent,#007aff)]/40 bg-[var(--surface)]/92 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_8px_20px_-10px_rgba(0,0,0,0.4)]"
                />
              )}
              <Icon className="relative z-10 h-4 w-4 shrink-0" />
              <span className="relative z-10">{label}</span>
            </button>
          );
        })}
      </div>

      <div className="w-[210px] rounded-3xl border border-[var(--border)] bg-[var(--surface)]/85 p-5 backdrop-blur-xl shadow-lg">
        <p className="text-[11px] font-semibold text-[var(--component-accent,#007aff)]">Active tool</p>
        <h3 className="mt-1 text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">{current.label}</h3>
        <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">{current.hint}</p>
      </div>
    </div>
  );
}
