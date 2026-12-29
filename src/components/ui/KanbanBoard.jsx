import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * KanbanBoard — lightweight interactive three-column board letting users
 * promote tasks smoothly across Todo, Doing, and Done.
 * Adapted from shadcnblocks/kibo (MIT).
 */
const COLS = ['Todo', 'Doing', 'Done'];

export default function KanbanBoard({ initialTasks = [], className = '' }) {
  const [tasks, setTasks] = useState(initialTasks);

  const advance = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, col: (t.col + 1) % COLS.length } : t))
    );
  };

  return (
    <div className={`grid w-full max-w-[580px] grid-cols-3 gap-2.5 ${className}`}>
      {COLS.map((name, colIdx) => {
        const colTasks = tasks.filter((t) => t.col === colIdx);
        return (
          <div key={name} className="flex min-h-[200px] flex-col gap-2 rounded-[20px] border border-[var(--border)] bg-[var(--sunken)] p-2.5">
            <div className="flex items-center justify-between px-1.5 text-[12px] font-semibold text-[var(--text-secondary)]">
              <span>{name}</span>
              <span className="font-mono text-[11px] tabular-nums text-[var(--text-subtle)]">{colTasks.length}</span>
            </div>
            {colTasks.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => advance(t.id)}
                className="group flex cursor-pointer items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-left text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--component-accent,#007aff)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                <span className="truncate">{t.title}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-subtle)] group-hover:text-[var(--component-accent,#007aff)]" />
              </button>
            ))}
          </div>
        );
      })}
    </div>
  );
}
