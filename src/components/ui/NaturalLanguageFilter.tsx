import React, { useMemo, useState } from 'react';
import { Filter, Sparkles } from 'lucide-react';

const TOKENS = [
  'category:cards',
  'category:buttons',
  'motion:spring',
  'theme:dark',
  'status:new',
];

const SAMPLES = [
  { name: 'Specular Metal Button', tokens: ['category:buttons', 'motion:spring', 'status:new'] },
  { name: 'Lanyard Badge Card', tokens: ['category:cards', 'motion:spring', 'status:new'] },
  { name: 'Accordion Strip Gallery', tokens: ['category:cards', 'theme:dark'] },
  { name: 'Slide Confirm Rail', tokens: ['category:buttons', 'theme:dark'] },
];

export default function NaturalLanguageFilter() {
  const [query, setQuery] = useState('category:cards');

  const matches = useMemo(() => {
    const parts = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!parts.length) return SAMPLES;
    return SAMPLES.filter((item) =>
      parts.every((p) => item.name.toLowerCase().includes(p) || item.tokens.some((t) => t.includes(p)))
    );
  }, [query]);

  return (
    <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--elevated)] px-3 py-2">
        <Filter className="h-4 w-4 shrink-0 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try category:cards motion:spring"
          aria-label="Filter query"
          className="w-full bg-transparent text-[13px] font-semibold text-[var(--text-primary)] placeholder:font-normal placeholder:text-[var(--text-subtle)] outline-none"
        />
      </div>

      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {TOKENS.map((tok) => (
          <button
            key={tok}
            type="button"
            onClick={() => setQuery((q) => (q.includes(tok) ? q.replace(tok, '').trim() : `${q} ${tok}`.trim()))}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              query.includes(tok)
                ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
                : 'bg-[var(--sunken)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
            {tok}
          </button>
        ))}
      </div>

      <ul className="mt-3 divide-y divide-[var(--border)]">
        {matches.length === 0 ? (
          <li className="py-5 text-center text-[12px] text-[var(--text-secondary)]">No matching items.</li>
        ) : (
          matches.map((m) => (
            <li key={m.name} className="flex items-center justify-between py-2.5 text-[13px]">
              <span className="font-semibold text-[var(--text-primary)]">{m.name}</span>
              <span className="text-[11px] text-[var(--text-subtle)]">{m.tokens.length} tags</span>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
