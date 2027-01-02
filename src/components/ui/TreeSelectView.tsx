import React, { useState } from 'react';
import { Check, ChevronRight, Minus } from 'lucide-react';

interface TreeGroup {
  id: string;
  label: string;
  children: { id: string; label: string }[];
}

const GROUPS: TreeGroup[] = [
  {
    id: 'text',
    label: 'Typography',
    children: [
      { id: 'pressure', label: 'Proximity Pressure' },
      { id: 'focus', label: 'True Focus Headline' },
      { id: 'curve', label: 'Curved Marquee' },
    ],
  },
  {
    id: 'cats',
    label: 'Cat Notes',
    children: [
      { id: 'mochi', label: 'Mochi Window Log' },
      { id: 'nori', label: 'Nori Sunbeam Map' },
    ],
  },
];

export default function TreeSelectView() {
  const [expanded, setExpanded] = useState<string[]>(['text', 'cats']);
  const [checked, setChecked] = useState<string[]>(['pressure', 'mochi']);

  const toggleExpand = (id: string) => {
    setExpanded((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleLeaf = (id: string) => {
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleGroup = (group: TreeGroup) => {
    const ids = group.children.map((c) => c.id);
    const allChecked = ids.every((id) => checked.includes(id));
    if (allChecked) {
      setChecked((prev) => prev.filter((id) => !ids.includes(id)));
    } else {
      setChecked((prev) => Array.from(new Set([...prev, ...ids])));
    }
  };

  return (
    <div className="w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[13px] font-semibold text-[var(--text-primary)]">Library selection</span>
        <span className="text-[12px] font-semibold text-[var(--component-accent,#007aff)]" style={{ fontVariantNumeric: 'tabular-nums' }}>
          {checked.length} selected
        </span>
      </div>

      <div className="space-y-1">
        {GROUPS.map((group) => {
          const isOpen = expanded.includes(group.id);
          const count = group.children.filter((c) => checked.includes(c.id)).length;
          const all = count === group.children.length;
          const some = count > 0 && !all;

          return (
            <div key={group.id}>
              <div className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-[var(--sunken)]">
                <button
                  type="button"
                  aria-label={isOpen ? `Collapse ${group.label}` : `Expand ${group.label}`}
                  onClick={() => toggleExpand(group.id)}
                  className="rounded p-0.5 text-[var(--text-subtle)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
                >
                  <ChevronRight className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-90' : ''}`} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={all ? true : some ? 'mixed' : false}
                  onClick={() => toggleGroup(group)}
                  className="flex flex-1 items-center gap-2 text-left text-[13px] font-semibold text-[var(--text-primary)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] rounded"
                >
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded border ${
                      all || some
                        ? 'border-[var(--component-accent-fill,#0071eb)] bg-[var(--component-accent-fill,#0071eb)] text-white'
                        : 'border-[var(--border-strong)] bg-[var(--surface)]'
                    }`}
                  >
                    {all && <Check className="h-3 w-3" aria-hidden="true" />}
                    {some && <Minus className="h-3 w-3" aria-hidden="true" />}
                  </span>
                  <span>{group.label}</span>
                </button>
              </div>

              {isOpen && (
                <div className="ml-8 mt-0.5 space-y-0.5 border-l border-[var(--border)] pl-2">
                  {group.children.map((leaf) => {
                    const isChecked = checked.includes(leaf.id);
                    return (
                      <button
                        key={leaf.id}
                        type="button"
                        role="checkbox"
                        aria-checked={isChecked}
                        onClick={() => toggleLeaf(leaf.id)}
                        className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[13px] text-[var(--text-secondary)] outline-none hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
                      >
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded border ${
                            isChecked
                              ? 'border-[var(--component-accent-fill,#0071eb)] bg-[var(--component-accent-fill,#0071eb)] text-white'
                              : 'border-[var(--border-strong)] bg-[var(--surface)]'
                          }`}
                        >
                          {isChecked && <Check className="h-3 w-3" aria-hidden="true" />}
                        </span>
                        <span className={isChecked ? 'font-semibold text-[var(--text-primary)]' : ''}>
                          {leaf.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
