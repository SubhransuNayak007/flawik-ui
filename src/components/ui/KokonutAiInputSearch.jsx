import React, { useRef, useState } from 'react';
import { ArrowUp, BookOpen, Cat, Globe, Sparkles } from 'lucide-react';

const DEFAULT_TOOLS = [
  { id: 'browse', label: 'Catalog', icon: BookOpen, placeholder: 'Search folios and reading rooms...' },
  { id: 'cats', label: 'Residents', icon: Cat, placeholder: 'Find a resident cat by floor...' },
  { id: 'web', label: 'Archive', icon: Globe, placeholder: 'Query external cat archives...' },
];

/**
 * KokonutAiInputSearch — auto-resizing AI search bar with tool chips and model switcher.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiInputSearch({
  tools = DEFAULT_TOOLS,
  models = ['Flawik Mini', 'Flawik Pro'],
  onSearch,
  className = '',
}) {
  const [query, setQuery] = useState('');
  const [toolId, setToolId] = useState(tools[0]?.id);
  const [modelIdx, setModelIdx] = useState(0);
  const [lastQuery, setLastQuery] = useState('');
  const textareaRef = useRef(null);

  const activeTool = tools.find((t) => t.id === toolId) || tools[0];

  const handleInput = (e) => {
    setQuery(e.target.value);
    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = `${Math.min(120, el.scrollHeight)}px`;
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLastQuery(query.trim());
    onSearch?.({ query: query.trim(), tool: toolId, model: models[modelIdx] });
    setQuery('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  return (
    <form
      onSubmit={submit}
      className={`w-full max-w-[380px] rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-3 shadow-sm ${className}`}
    >
      <textarea
        ref={textareaRef}
        rows={1}
        value={query}
        onChange={handleInput}
        placeholder={activeTool?.placeholder}
        aria-label="Search cat library"
        className="w-full resize-none bg-transparent px-1 text-[13px] leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:outline-none"
      />

      <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-2">
        <div className="flex flex-wrap items-center gap-1">
          {tools.map((t) => {
            const Icon = t.icon;
            const active = t.id === toolId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setToolId(t.id)}
                className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition-colors ${
                  active
                    ? 'bg-[var(--component-accent,#007aff)]/15 text-[var(--component-accent,#007aff)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--sunken)]'
                }`}
              >
                <Icon className="h-3 w-3" aria-hidden="true" />
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setModelIdx((i) => (i + 1) % models.length)}
            className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-full bg-[var(--sunken)] px-2.5 text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Sparkles className="h-3 w-3 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
            {models[modelIdx]}
          </button>
          <button
            type="submit"
            disabled={!query.trim()}
            aria-label="Run search"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[var(--component-accent-fill,#0071eb)] text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {lastQuery && (
        <div className="mt-2 text-[11px] text-[var(--text-subtle)]">
          Searched {activeTool?.label}: “{lastQuery}”
        </div>
      )}
    </form>
  );
}
