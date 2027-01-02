import React, { useState } from 'react';
import { Check, Plus, Settings2 } from 'lucide-react';

const DEFAULT_INSTRUCTIONS = [
  { id: 'concise', title: 'Concise Notes', desc: 'Keep cat care summaries under 3 lines.' },
  { id: 'monochrome', title: 'Monochrome Only', desc: 'Use pure grey tokens and single blue accent.' },
  { id: 'sfpro', title: 'SF Pro Typography', desc: 'Regular for body copy, Semibold for labels.' },
];

/**
 * CultAiInstructions — toggleable instruction ruleset popover/card with custom rule creation.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultAiInstructions({
  initialInstructions = DEFAULT_INSTRUCTIONS,
  className = '',
}) {
  const [items, setItems] = useState(initialInstructions);
  const [activeIds, setActiveIds] = useState(['concise', 'sfpro']);
  const [draft, setDraft] = useState('');

  const toggle = (id) => {
    setActiveIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const addRule = (e) => {
    e.preventDefault();
    const title = draft.trim();
    if (!title) return;
    const id = `custom-${Date.now()}`;
    setItems((prev) => [...prev, { id, title, desc: 'Custom library rule' }]);
    setActiveIds((prev) => [...prev, id]);
    setDraft('');
  };

  return (
    <div
      className={`w-full max-w-[340px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm ${className}`}
    >
      <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
        <div className="flex items-center gap-2">
          <Settings2 size={15} aria-hidden="true" className="text-[var(--component-accent,#007AFF)]" />
          <p className="text-[13.5px] font-semibold text-[var(--text-primary)]">Library Instructions</p>
        </div>
        <span className="font-mono text-[11px] text-[var(--text-subtle)] tabular-nums">
          {activeIds.length}/{items.length}
        </span>
      </div>

      <ul className="my-2 divide-y divide-[var(--border)]">
        {items.map((item) => {
          const on = activeIds.includes(item.id);
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(item.id)}
                className="flex w-full items-start justify-between gap-3 py-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] rounded-lg"
              >
                <div>
                  <p className="text-[12.5px] font-semibold text-[var(--text-primary)]">{item.title}</p>
                  <p className="text-[11.5px] text-[var(--text-secondary)]">{item.desc}</p>
                </div>
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                    on
                      ? 'border-[var(--component-accent,#007AFF)] bg-[var(--component-accent-fill,#0071EB)] text-white'
                      : 'border-[var(--border-strong)] bg-[var(--sunken)]'
                  }`}
                >
                  {on && <Check size={12} aria-hidden="true" />}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <form onSubmit={addRule} className="mt-2 flex gap-1.5">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add rule…"
          aria-label="Add custom rule"
          className="h-8 flex-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-2.5 text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:border-[var(--component-accent,#007AFF)] focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Add instruction"
          className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--component-accent-fill,#0071EB)] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          <Plus size={14} aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
