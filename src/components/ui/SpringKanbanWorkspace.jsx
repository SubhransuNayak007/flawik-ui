import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus, ArrowRight, RotateCcw, Trash2 } from 'lucide-react';

const COLS = ['Todo', 'Active', 'Done'];

const INITIAL_TASKS = [
  { id: 1, title: 'Warm east sill', col: 0, priority: true },
  { id: 2, title: 'Refill water bowl', col: 1, priority: false },
  { id: 3, title: 'Fold wool blanket', col: 2, priority: false },
  { id: 4, title: 'Inspect salmon jar', col: 0, priority: true },
];

/**
 * SpringKanbanWorkspace — tactile multi-column task workspace featuring live completion ring,
 * inline quick-add, priority filter, Framer Motion layout reflow, and delete with Undo.
 */
export default function SpringKanbanWorkspace({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [draft, setDraft] = useState('');
  const [onlyPriority, setOnlyPriority] = useState(false);
  const [deleted, setDeleted] = useState(null);

  const visible = useMemo(
    () => (onlyPriority ? tasks.filter((t) => t.priority) : tasks),
    [tasks, onlyPriority]
  );

  const doneRatio = tasks.length ? tasks.filter((t) => t.col === 2).length / tasks.length : 0;
  const r = 13;
  const c = 2 * Math.PI * r;

  const addTask = (e) => {
    e.preventDefault();
    const title = draft.trim();
    if (!title) return;
    setTasks((prev) => [{ id: Date.now(), title, col: 0, priority: onlyPriority }, ...prev]);
    setDraft('');
  };

  const advance = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, col: (t.col + 1) % 3 } : t)));
  };

  const remove = (task) => {
    setDeleted(task);
    setTasks((prev) => prev.filter((t) => t.id !== task.id));
  };

  const undo = () => {
    if (!deleted) return;
    setTasks((prev) => [deleted, ...prev]);
    setDeleted(null);
  };

  return (
    <div className={`w-full max-w-[460px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <svg width="34" height="34" viewBox="0 0 34 34" className="-rotate-90" aria-hidden="true">
            <circle cx="17" cy="17" r={r} fill="none" stroke="var(--border)" strokeWidth="3.5" />
            <motion.circle
              cx="17"
              cy="17"
              r={r}
              fill="none"
              stroke="var(--component-accent)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={c}
              animate={{ strokeDashoffset: c * (1 - doneRatio) }}
              transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 200, damping: 24 }}
            />
          </svg>
          <div>
            <p className="text-[13px] font-semibold text-[var(--text-primary)]">Cat board</p>
            <p className="font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
              {Math.round(doneRatio * 100)}% complete
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {deleted && (
            <button
              type="button"
              onClick={undo}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--component-accent)] bg-[var(--component-accent)]/10 px-2.5 py-1 text-[11px] font-semibold text-[var(--component-accent)]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" /> Undo
            </button>
          )}
          <button
            type="button"
            aria-pressed={onlyPriority}
            onClick={() => setOnlyPriority((v) => !v)}
            className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
              onlyPriority
                ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)] text-white'
                : 'border-[var(--border)] bg-[var(--sunken)] text-[var(--text-secondary)]'
            }`}
          >
            Priority
          </button>
        </div>
      </div>

      <form onSubmit={addTask} className="mb-3 flex gap-1.5">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a cat task..."
          className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-1.5 text-[12px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-subtle)] focus:border-[var(--component-accent)]"
        />
        <button
          type="submit"
          aria-label="Add task"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--component-accent-fill)] text-white"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>

      <div className="grid grid-cols-3 gap-2">
        {COLS.map((label, colIdx) => {
          const items = visible.filter((t) => t.col === colIdx);
          return (
            <div key={label} className="rounded-2xl border border-[var(--border)] bg-[var(--sunken)] p-2">
              <div className="mb-2 flex items-center justify-between px-1 text-[11px] font-semibold text-[var(--text-secondary)]">
                <span>{label}</span>
                <span className="font-mono tabular-nums">{items.length}</span>
              </div>
              <div className="space-y-1.5">
                <AnimatePresence>
                  {items.map((task) => (
                    <motion.div
                      key={task.id}
                      layout
                      initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.88 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-xs"
                    >
                      <p className="text-[11px] font-semibold leading-snug text-[var(--text-primary)]">{task.title}</p>
                      <div className="mt-1.5 flex items-center justify-between">
                        <button
                          type="button"
                          aria-label={`Move ${task.title}`}
                          onClick={() => advance(task.id)}
                          className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[var(--component-accent)] hover:underline"
                        >
                          {colIdx === 2 ? 'Reset' : 'Next'} <ArrowRight className="h-2.5 w-2.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${task.title}`}
                          onClick={() => remove(task)}
                          className="text-[var(--text-subtle)] hover:text-[var(--text-primary)]"
                        >
                          <Trash2 className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
