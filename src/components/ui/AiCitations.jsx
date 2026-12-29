import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';

/**
 * AiCitations — inline numbered citation chips linked to expandable source
 * cards for RAG / AI answers. Adapted from educlopez/smoothui & kokonutui (MIT).
 */
export default function AiCitations({ answer, sources = [] }) {
  const [activeId, setActiveId] = useState(sources[0]?.id ?? null);
  const current = sources.find((s) => s.id === activeId);

  return (
    <div className="w-full max-w-[460px] rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xs">
      <p className="text-[14px] leading-[1.6] text-[var(--text-primary)]">
        {answer}{' '}
        {sources.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveId(s.id)}
            aria-pressed={activeId === s.id}
            className={`mx-0.5 inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full align-text-top font-mono text-[10.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
              activeId === s.id
                ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
                : 'border border-[var(--border-strong)] bg-[var(--elevated)] text-[var(--text-secondary)]'
            }`}
          >
            {s.id}
          </button>
        ))}
      </p>
      {current && (
        <div className="mt-4 flex items-start justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--sunken)] p-3.5">
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold text-[var(--text-primary)]">{current.title}</p>
            <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">{current.note}</p>
          </div>
          <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-subtle)]" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}
