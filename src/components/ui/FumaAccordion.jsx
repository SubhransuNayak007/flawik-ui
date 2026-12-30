import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const ITEMS = [
  { id: '1', q: 'How do I install Flawik tokens?', a: 'Copy the :root token block into your global stylesheet.' },
  { id: '2', q: 'Do components support dark mode?', a: 'Yes, every surface reads semantic CSS variables automatically.' },
];

/**
 * FumaAccordion — clean bordered docs FAQ stack with smooth chevron flip.
 * Adapted from fuma-nama/fumadocs (MIT).
 */
export default function FumaAccordion() {
  const [open, setOpen] = useState('1');
  return (
    <div className="w-full max-w-[340px] divide-y divide-[var(--border)] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
      {ITEMS.map((item) => {
        const isOpen = open === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? '' : item.id)}
              className="flex w-full items-center justify-between px-4 py-3 text-left text-[13px] font-semibold text-[var(--text-primary)]"
            >
              <span>{item.q}</span>
              <ChevronDown className={`h-4 w-4 text-[var(--text-secondary)] transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            {isOpen && <p className="px-4 pb-3 text-[12px] text-[var(--text-secondary)]">{item.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
