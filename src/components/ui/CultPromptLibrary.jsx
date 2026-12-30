import React, { useState } from 'react';
import { Check, Copy, Search } from 'lucide-react';

const PROMPTS = [
  { id: 'p1', cat: 'UI', title: 'Monochrome hero', text: 'Build a neutral-0 hero with one blue action pill and instant focus rings.' },
  { id: 'p2', cat: 'Motion', title: 'Spring tab bar', text: 'Share layoutId across pill tabs using stiffness 420 and damping 32.' },
  { id: 'p3', cat: 'Copy', title: 'Quiet library note', text: 'Rewrite the intro sentence using calm cat-library copy under 18 words.' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * CultPromptLibrary — searchable prompt snippet shelf with instant one-click
 * clipboard copy confirmation.
 * Inspired by nolly-studio/cult-ui (MIT).
 */
export default function CultPromptLibrary({ className = '' }) {
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState('');

  const filtered = PROMPTS.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.cat.toLowerCase().includes(query.toLowerCase()) ||
      p.text.toLowerCase().includes(query.toLowerCase())
  );

  const copy = (p) => {
    if (navigator.clipboard) navigator.clipboard.writeText(p.text).catch(() => {});
    setCopiedId(p.id);
    setTimeout(() => setCopiedId(''), 1200);
  };

  return (
    <div className={`w-full max-w-[420px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="relative mb-3">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-subtle)]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search prompts..."
          aria-label="Search prompts"
          className={`w-full rounded-xl border border-[var(--border)] bg-[var(--sunken)] py-1.5 pl-8 pr-3 text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] ${FOCUS}`}
        />
      </div>

      <div className="space-y-2">
        {filtered.map((p) => {
          const isCopied = copiedId === p.id;
          return (
            <div key={p.id} className="rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-[var(--sunken)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--component-accent)]">
                    {p.cat}
                  </span>
                  <span className="text-[12px] font-semibold text-[var(--text-primary)]">{p.title}</span>
                </div>
                <button
                  type="button"
                  onClick={() => copy(p)}
                  aria-label={`Copy ${p.title}`}
                  className={`flex items-center gap-1 rounded-lg bg-[var(--surface)] px-2 py-1 text-[10px] font-semibold text-[var(--text-primary)] ${FOCUS}`}
                >
                  {isCopied ? <Check className="h-3 w-3 text-[var(--component-accent)]" /> : <Copy className="h-3 w-3" />}
                  {isCopied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">{p.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
