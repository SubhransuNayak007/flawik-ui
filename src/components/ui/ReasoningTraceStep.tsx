import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronRight, Clock } from 'lucide-react';

interface TraceStep {
  id: string;
  label: string;
  duration: string;
  detail: string;
}

const STEPS: TraceStep[] = [
  { id: 'scan', label: 'Scanned docsRegistry.js', duration: '0.4s', detail: 'Counted 1,001 entries across 12 categories and indexed existing slugs.' },
  { id: 'filter', label: 'Checked duplicate collisions', duration: '0.2s', detail: 'Renamed conflicting slugs so every registry route stays unique.' },
  { id: 'tokens', label: 'Verified neutral token ramp', duration: '0.3s', detail: 'Confirmed all borders, surfaces, and text read from semantic variables.' },
];

export default function ReasoningTraceStep() {
  const [expanded, setExpanded] = useState(true);
  const [activeId, setActiveId] = useState<string>('scan');

  return (
    <div className="w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between gap-3 rounded-xl px-1 py-0.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        <div className="flex items-center gap-2">
          <ChevronRight
            className={`h-4 w-4 text-[var(--text-subtle)] transition-transform ${expanded ? 'rotate-90' : ''}`}
            aria-hidden="true"
          />
          <span className="text-[13px] font-semibold text-[var(--text-primary)]">
            Thought through 3 steps
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-subtle)]" style={{ fontVariantNumeric: 'tabular-nums' }}>
          <Clock className="h-3 w-3" aria-hidden="true" />
          0.9s total
        </span>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="mt-3 space-y-2 border-l border-[var(--border)] pl-4"
          >
            {STEPS.map((step) => {
              const selected = activeId === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveId(step.id)}
                  className={`block w-full rounded-xl border px-3 py-2.5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                    selected
                      ? 'border-[var(--border-strong)] bg-[var(--elevated)]'
                      : 'border-transparent hover:bg-[var(--sunken)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--text-primary)]">
                      <Check className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
                      {step.label}
                    </span>
                    <span className="text-[11px] text-[var(--text-subtle)]" style={{ fontVariantNumeric: 'tabular-nums' }}>
                      {step.duration}
                    </span>
                  </div>
                  {selected && (
                    <p className="mt-1.5 pl-5 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                      {step.detail}
                    </p>
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
