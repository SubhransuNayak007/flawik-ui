import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';

const SEED = [
  { id: 1, text: 'Audit upstream MIT components', done: true },
  { id: 2, text: 'Test WebGL2 refraction lenses', done: true },
  { id: 3, text: 'Refill salmon treat jar', done: false },
];

/**
 * KokonutAiTodo — AI task checklist with spring progress bar, toggle
 * animation, and inline task entry.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiTodo({ className = '' }) {
  const [items, setItems] = useState(SEED);
  const [draft, setDraft] = useState('');

  const doneCount = items.filter((i) => i.done).length;
  const pct = items.length ? Math.round((doneCount / items.length) * 100) : 0;

  const toggle = (id) => setItems((prev) => prev.map((it) => (it.id === id ? { ...it, done: !it.done } : it)));
  const add = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setItems((prev) => [...prev, { id: Date.now(), text: draft.trim(), done: false }]);
    setDraft('');
  };

  return (
    <div className={`w-full max-w-[330px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="flex items-center justify-between text-[12px] font-semibold">
        <span className="text-[var(--text-primary)]">Agent checklist</span>
        <span className="tabular-nums text-[var(--component-accent,#007aff)]">{doneCount}/{items.length}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--sunken)]">
        <motion.div
          initial={false}
          animate={{ scaleX: pct / 100 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          className="h-full origin-left rounded-full bg-[var(--component-accent-fill,#0071eb)]"
        />
      </div>

      <ul className="mt-3 space-y-1.5">
        {items.map((it) => (
          <li key={it.id}>
            <button
              type="button"
              onClick={() => toggle(it.id)}
              aria-pressed={it.done}
              className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2 py-1.5 text-left transition-colors hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              <span
                className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                  it.done
                    ? 'border-transparent bg-[var(--component-accent-fill,#0071eb)] text-white'
                    : 'border-[var(--border-strong)] bg-[var(--surface)]'
                }`}
              >
                {it.done && <Check className="h-3 w-3" aria-hidden="true" />}
              </span>
              <span className={`text-[12.5px] ${it.done ? 'text-[var(--text-subtle)] line-through' : 'text-[var(--text-primary)]'}`}>
                {it.text}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={add} className="mt-3 flex gap-1.5 border-t border-[var(--border)] pt-3">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add step..."
          aria-label="New task"
          className="h-8 flex-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-2.5 text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        />
        <button
          type="submit"
          aria-label="Add task"
          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
