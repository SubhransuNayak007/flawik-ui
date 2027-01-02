import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronDown, LoaderCircle } from 'lucide-react';

const DEFAULT_STEPS = [
  { id: 'scan', label: 'Scanning cat folio index', detail: ['420 entries checked', '12 sunlit benches matched'] },
  { id: 'rank', label: 'Ranking quiet reading spots', detail: ['East window: 0.94', 'Conservatory: 0.88'] },
  { id: 'cite', label: 'Attaching shelf citations', detail: ['Wing A · Shelf 3'] },
];

/**
 * KokonutAiLoading — multi-step agent progress card with live log lines and collapse-on-complete.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiLoading({
  steps: stepsProp,
  collapseWhenDone = true,
  className = '',
}) {
  const [stepIdx, setStepIdx] = useState(1);
  const [collapsed, setCollapsed] = useState(false);
  const reduceMotion = useReducedMotion();

  const steps =
    stepsProp ||
    DEFAULT_STEPS.map((s, i) => ({
      ...s,
      status: i < stepIdx ? 'done' : i === stepIdx ? 'running' : 'pending',
    }));

  const allDone = steps.every((s) => s.status === 'done');

  useEffect(() => {
    if (stepsProp) return undefined;
    const id = setInterval(() => {
      setStepIdx((i) => {
        if (i >= DEFAULT_STEPS.length) return 0;
        return i + 1;
      });
    }, 1800);
    return () => clearInterval(id);
  }, [stepsProp]);

  useEffect(() => {
    if (allDone && collapseWhenDone) {
      const t = setTimeout(() => setCollapsed(true), 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setCollapsed(false), 0);
    return () => clearTimeout(t);
  }, [allDone, collapseWhenDone]);

  return (
    <div className={`w-full max-w-[340px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 ${className}`}>
      <button
        type="button"
        onClick={() => setCollapsed((v) => !v)}
        className="flex w-full cursor-pointer items-center justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        <div className="flex items-center gap-2 text-[12px] font-semibold text-[var(--text-primary)]">
          {allDone ? (
            <Check className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
          ) : (
            <LoaderCircle className="h-3.5 w-3.5 animate-spin text-[var(--component-accent,#007aff)]" aria-hidden="true" />
          )}
          <span>{allDone ? 'Completed 3 steps' : 'Working through library index'}</span>
        </div>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[var(--text-subtle)] transition-transform ${collapsed ? '' : 'rotate-180'}`}
          aria-hidden="true"
        />
      </button>

      {!collapsed && (
        <div className="mt-3 space-y-2.5 border-t border-[var(--border)] pt-2.5">
          {steps.map((s) => (
            <div key={s.id} className="text-[12px]">
              <div className="flex items-center gap-2">
                {s.status === 'done' ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
                ) : s.status === 'running' ? (
                  <LoaderCircle className="h-3.5 w-3.5 shrink-0 animate-spin text-[var(--text-primary)]" aria-hidden="true" />
                ) : (
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--border-strong)]" aria-hidden="true" />
                )}
                <span
                  className={
                    s.status === 'pending'
                      ? 'text-[var(--text-subtle)]'
                      : 'font-semibold text-[var(--text-primary)]'
                  }
                >
                  {s.label}
                </span>
              </div>
              {s.status === 'running' && s.detail?.length > 0 && (
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="ml-5 mt-1 space-y-0.5 text-[11px] text-[var(--text-secondary)]"
                >
                  {s.detail.map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                </motion.div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
