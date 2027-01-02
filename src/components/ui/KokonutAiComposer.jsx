import React, { useState } from 'react';
import { ArrowUp, AtSign, BookOpen, Cat, FileText, Sparkles } from 'lucide-react';

const SOURCES = [
  { id: 'index', label: 'cat-index.md', kind: 'doc', icon: FileText },
  { id: 'floor2', label: 'east-window.md', kind: 'file', icon: BookOpen },
  { id: 'milo', label: 'milo-profile', kind: 'chat', icon: Cat },
];

/**
 * KokonutAiComposer — rich prompt composer with @-mention source chips, model picker, and send state.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiComposer({
  sources = SOURCES,
  models = ['Flawik Opus', 'Flawik Mini'],
  className = '',
}) {
  const [text, setText] = useState('Summarize quiet window seats from ');
  const [attached, setAttached] = useState([sources[0]]);
  const [showMentions, setShowMentions] = useState(false);
  const [modelIdx, setModelIdx] = useState(0);
  const [sent, setSent] = useState(0);

  const toggleSource = (src) => {
    setAttached((prev) =>
      prev.some((s) => s.id === src.id) ? prev.filter((s) => s.id !== src.id) : [...prev, src]
    );
    setShowMentions(false);
  };

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSent((n) => n + 1);
    setText('');
  };

  return (
    <form
      onSubmit={submit}
      className={`relative w-full max-w-[380px] rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-3 shadow-sm ${className}`}
    >
      {attached.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-1.5">
          {attached.map((s) => (
            <span
              key={s.id}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--sunken)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-primary)]"
            >
              @{s.label}
              <button
                type="button"
                aria-label={`Remove ${s.label}`}
                onClick={() => toggleSource(s)}
                className="cursor-pointer text-[var(--text-subtle)] hover:text-[var(--text-primary)]"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      <textarea
        rows={2}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ask the catalog... click @ to attach a source"
        aria-label="Prompt composer"
        className="w-full resize-none bg-transparent px-1 text-[13px] leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:outline-none"
      />

      {showMentions && (
        <div className="mb-2 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {sources.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => toggleSource(s)}
                className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[12px] text-[var(--text-primary)] hover:bg-[var(--surface)]"
              >
                <Icon className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
                <span className="font-semibold">{s.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-2 flex items-center justify-between border-t border-[var(--border)] pt-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowMentions((v) => !v)}
            aria-label="Attach context source"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-[var(--sunken)]"
          >
            <AtSign className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setModelIdx((i) => (i + 1) % models.length)}
            className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-full bg-[var(--sunken)] px-2.5 text-[11px] font-semibold text-[var(--text-primary)]"
          >
            <Sparkles className="h-3 w-3 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
            {models[modelIdx]}
          </button>
        </div>

        <div className="flex items-center gap-2">
          {sent > 0 && <span className="text-[11px] text-[var(--text-subtle)] tabular-nums">Sent {sent}</span>}
          <button
            type="submit"
            disabled={!text.trim()}
            aria-label="Send"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[var(--component-accent-fill,#0071eb)] text-white disabled:opacity-40"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </form>
  );
}
