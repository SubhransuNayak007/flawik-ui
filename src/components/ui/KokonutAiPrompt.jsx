import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Paperclip, Sparkles } from 'lucide-react';

const MODELS = ['Flawik Mini', 'Flawik Pro', 'Flawik Reason'];

/**
 * KokonutAiPrompt — interactive AI prompt composer with model switcher,
 * attachment toggle, and animated send confirmation.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiPrompt({ className = '' }) {
  const [text, setText] = useState('List quiet reading benches near the sunny window');
  const [modelIdx, setModelIdx] = useState(1);
  const [attached, setAttached] = useState(true);
  const [sentCount, setSentCount] = useState(0);

  const send = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSentCount((n) => n + 1);
    setText('');
  };

  return (
    <form
      onSubmit={send}
      className={`w-full max-w-[360px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-[0_14px_34px_-22px_rgba(0,0,0,0.3)] ${className}`}
    >
      {attached && (
        <div className="mb-2 flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--sunken)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-secondary)]">
            cat-index.md
            <button
              type="button"
              onClick={() => setAttached(false)}
              aria-label="Remove attachment"
              className="ml-0.5 cursor-pointer text-[var(--text-subtle)] hover:text-[var(--text-primary)]"
            >
              ×
            </button>
          </span>
        </div>
      )}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={2}
        placeholder="Ask the cat library..."
        aria-label="AI prompt"
        className="w-full resize-none bg-transparent px-1 text-[13px] leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus-visible:outline-none"
      />
      <div className="mt-2 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setAttached((v) => !v)}
            aria-label="Toggle attachment"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <Paperclip className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setModelIdx((i) => (i + 1) % MODELS.length)}
            className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-full bg-[var(--sunken)] px-2.5 text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <Sparkles className="h-3 w-3 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
            {MODELS[modelIdx]}
          </button>
        </div>
        <div className="flex items-center gap-2">
          {sentCount > 0 && (
            <span className="text-[11px] text-[var(--text-secondary)] tabular-nums">Sent {sentCount}</span>
          )}
          <motion.button
            type="submit"
            whileTap={{ scale: 0.92 }}
            aria-label="Send prompt"
            disabled={!text.trim()}
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[var(--component-accent-fill,#0071eb)] text-white disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.button>
        </div>
      </div>
    </form>
  );
}
