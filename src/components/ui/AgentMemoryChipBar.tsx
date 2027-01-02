import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Brain, Plus, X } from 'lucide-react';

export interface MemoryChip {
  id: string;
  label: string;
  pinned: boolean;
}

const INITIAL_MEMORIES: MemoryChip[] = [
  { id: '1', label: 'SF Pro typography', pinned: true },
  { id: '2', label: 'Pure neutral greys', pinned: true },
  { id: '3', label: 'Cat copy only', pinned: false },
  { id: '4', label: 'Reduced motion safe', pinned: false },
];

export default function AgentMemoryChipBar() {
  const [chips, setChips] = useState<MemoryChip[]>(INITIAL_MEMORIES);
  const [draft, setDraft] = useState('');
  const [adding, setAdding] = useState(false);

  const addChip = () => {
    const clean = draft.trim();
    if (!clean) return;
    setChips((prev) => [...prev, { id: String(Date.now()), label: clean, pinned: true }]);
    setDraft('');
    setAdding(false);
  };

  return (
    <div className="w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Brain className="h-4 w-4 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
          <span className="text-[13px] font-semibold text-[var(--text-primary)]">Active context memory</span>
        </div>
        <span className="text-[11px] text-[var(--text-subtle)]" style={{ fontVariantNumeric: 'tabular-nums' }}>
          {chips.filter((c) => c.pinned).length} pinned
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <AnimatePresence>
          {chips.map((chip) => (
            <motion.div
              key={chip.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.16 }}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-semibold transition-colors ${
                chip.pinned
                  ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent,#007aff)]/10 text-[var(--text-primary)]'
                  : 'border-[var(--border)] bg-[var(--elevated)] text-[var(--text-secondary)]'
              }`}
            >
              <button
                type="button"
                aria-pressed={chip.pinned}
                onClick={() =>
                  setChips((prev) =>
                    prev.map((c) => (c.id === chip.id ? { ...c, pinned: !c.pinned } : c))
                  )
                }
                className="outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] rounded"
              >
                {chip.label}
              </button>
              <button
                type="button"
                aria-label={`Remove ${chip.label}`}
                onClick={() => setChips((prev) => prev.filter((c) => c.id !== chip.id))}
                className="rounded-full p-0.5 text-[var(--text-subtle)] outline-none hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {adding ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addChip();
            }}
            className="inline-flex items-center gap-1"
          >
            <input
              autoFocus
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={() => {
                if (!draft.trim()) setAdding(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setDraft('');
                  setAdding(false);
                }
              }}
              placeholder="Add rule"
              aria-label="New memory chip"
              className="w-28 rounded-full border border-[var(--component-accent,#007aff)] bg-[var(--surface)] px-3 py-1 text-[12px] text-[var(--text-primary)] outline-none"
            />
          </form>
        ) : (
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="inline-flex items-center gap-1 rounded-full border border-dashed border-[var(--border-strong)] px-3 py-1 text-[12px] font-semibold text-[var(--text-secondary)] outline-none hover:border-[var(--text-primary)] hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add</span>
          </button>
        )}
      </div>
    </div>
  );
}
