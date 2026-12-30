import React, { useState } from 'react';
import { Send } from 'lucide-react';

const TONES = ['Calm', 'Concise', 'Playful'];

/**
 * SmoothBackplateComposer — recessed backplate note composer with tone
 * selector pills, live character readout, and send state.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothBackplateComposer({ className = '' }) {
  const [tone, setTone] = useState('Calm');
  const [text, setText] = useState('East window bench stays sunny until noon.');
  const [sent, setSent] = useState(0);

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSent((n) => n + 1);
    setText('');
  };

  return (
    <form
      onSubmit={submit}
      className={`w-full max-w-[350px] rounded-3xl border border-[var(--border)] bg-[var(--sunken)] p-2 ${className}`}
    >
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
        <textarea
          rows={2}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Compose a library update..."
          aria-label="Composer text"
          className="w-full resize-none bg-transparent text-[13px] leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus-visible:outline-none"
        />
        <div className="mt-2 flex items-center justify-between border-t border-[var(--border)] pt-2.5 text-[11px] text-[var(--text-subtle)] tabular-nums">
          <span>{text.length} chars</span>
          {sent > 0 && <span className="font-semibold text-[var(--component-accent,#007aff)]">Posted {sent}</span>}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between gap-2 px-1">
        <div className="flex gap-1">
          {TONES.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tone === t}
              onClick={() => setTone(t)}
              className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                tone === t ? 'bg-[var(--surface)] text-[var(--component-accent,#007aff)] shadow-xs' : 'text-[var(--text-secondary)]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <button
          type="submit"
          aria-label="Post note"
          className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full bg-[var(--component-accent-fill,#0071eb)] px-3.5 text-[11.5px] font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <Send className="h-3 w-3" aria-hidden="true" />
          Post
        </button>
      </div>
    </form>
  );
}
