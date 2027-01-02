import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface ReleaseEntry {
  version: string;
  date: string;
  kind: 'Components' | 'Tokens' | 'Fixes';
  title: string;
  notes: string[];
}

const RELEASES: ReleaseEntry[] = [
  {
    version: 'v5.2',
    date: 'Dec 2026',
    kind: 'Components',
    title: 'Fifty new interactive components',
    notes: [
      'Added proximity pressure, focus reticle, and curved marquee typography.',
      'Shipped click sparks, electric border, and biometric hold unlock.',
    ],
  },
  {
    version: 'v5.1',
    date: 'Dec 2026',
    kind: 'Tokens',
    title: 'Monochrome and single blue lock',
    notes: [
      'Aligned light and dark neutral ramps to pure R=G=B steps.',
      'Pinned interactive emphasis to #007AFF light and #4DA3FF dark.',
    ],
  },
  {
    version: 'v5.0',
    date: 'Nov 2026',
    kind: 'Fixes',
    title: 'Cleaner focus rings and motion fallbacks',
    notes: ['Verified keyboard traversal across all dialog and menu widgets.'],
  },
];

export default function ChangelogTimeline() {
  const [filter, setFilter] = useState<'All' | ReleaseEntry['kind']>('All');
  const [openVersion, setOpenVersion] = useState<string>('v5.2');

  const visible = filter === 'All' ? RELEASES : RELEASES.filter((r) => r.kind === filter);

  return (
    <div className="w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="mb-4 flex flex-wrap gap-1.5">
        {(['All', 'Components', 'Tokens', 'Fixes'] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              filter === cat
                ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
                : 'bg-[var(--sunken)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="relative space-y-3 border-l border-[var(--border)] pl-5">
        {visible.map((rel) => {
          const isOpen = openVersion === rel.version;
          return (
            <div key={rel.version} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[25px] top-2.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--surface)]"
                style={{
                  backgroundColor: isOpen
                    ? 'var(--component-accent, #007aff)'
                    : 'var(--border-strong)',
                }}
              />
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenVersion(isOpen ? '' : rel.version)}
                className="flex w-full items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--elevated)] px-3.5 py-2.5 text-left outline-none hover:border-[var(--border-strong)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
              >
                <div>
                  <span className="text-[11px] font-semibold text-[var(--component-accent,#007aff)]">
                    {rel.version}
                  </span>
                  <span className="ml-2 text-[11px] text-[var(--text-subtle)]">{rel.date}</span>
                  <p className="text-[13px] font-semibold text-[var(--text-primary)]">{rel.title}</p>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--text-subtle)] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <ul className="mt-2 space-y-1 pl-2 text-[12px] text-[var(--text-secondary)]">
                  {rel.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
