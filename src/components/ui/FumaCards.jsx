import React from 'react';
import { BookOpen, Layers } from 'lucide-react';

/**
 * FumaCards — documentation navigation card pair with clean icon badges.
 * Adapted from fuma-nama/fumadocs (MIT).
 */
export default function FumaCards() {
  const cards = [
    { title: 'Quick start', desc: 'Configure tokens and font ramp.', Icon: BookOpen },
    { title: 'Components', desc: 'Explore interactive UI primitives.', Icon: Layers },
  ];
  return (
    <div className="grid w-full max-w-[380px] grid-cols-2 gap-3">
      {cards.map(({ title, desc, Icon }) => (
        <div key={title} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--component-accent)]">
          <div className="mb-2.5 flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--sunken)] text-[var(--component-accent)]">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">{title}</p>
          <p className="mt-1 text-[12px] text-[var(--text-secondary)]">{desc}</p>
        </div>
      ))}
    </div>
  );
}
