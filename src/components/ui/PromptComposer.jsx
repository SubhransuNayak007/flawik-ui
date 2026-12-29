import React, { useState } from 'react';
import { ArrowUp, Paperclip, Sparkles } from 'lucide-react';

/**
 * PromptComposer — clean AI composer box with quick prompt chips, mode pill,
 * and instant send feedback. Adapted from nolly-studio/cult-ui (MIT).
 */
export default function PromptComposer({ className = '' }) {
  const [text, setText] = useState('');
  const [mode, setMode] = useState('Fast');
  const [lastSent, setLastSent] = useState('');

  const send = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setLastSent(trimmed);
    setText('');
  };

  return (
    <div className={`w-full max-w-[460px] rounded-[26px] border border-[var(--border-strong)] bg-[var(--surface)] p-3 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.35)] ${className}`}>
      <textarea
        rows={2}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            send();
          }
        }}
        placeholder="Ask about Flawik components or cat care…"
        className="w-full resize-none bg-transparent px-2 pt-1.5 text-[14px] leading-[1.5] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] outline-none"
      />
      <div className="mt-2 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Attach file"
            className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-[var(--text-subtle)] hover:bg-[var(--elevated)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <Paperclip className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMode((m) => (m === 'Fast' ? 'Deep' : 'Fast'))}
            className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--elevated)] px-3 text-[12px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <Sparkles className="h-3 w-3 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
            {mode}
          </button>
        </div>
        <button
          type="button"
          onClick={send}
          disabled={!text.trim()}
          aria-label="Send prompt"
          className="grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-[var(--component-accent-fill,#0071eb)] text-white transition-opacity disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
      {lastSent && (
        <p className="mt-2 truncate px-2 text-[11.5px] text-[var(--text-subtle)]">
          Sent ({mode}): <span className="text-[var(--text-primary)]">{lastSent}</span>
        </p>
      )}
    </div>
  );
}
