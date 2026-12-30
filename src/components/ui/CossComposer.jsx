import React, { useState } from 'react';
import { Send } from 'lucide-react';

/**
 * CossComposer — compact message composer combining input and blue send action.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossComposer() {
  const [text, setText] = useState('');
  const [sent, setSent] = useState('No messages yet');

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSent(text.trim());
    setText('');
  };

  return (
    <div className="w-full max-w-[320px] space-y-2.5">
      <form onSubmit={submit} className="flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-sm">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a message..." className="min-w-0 flex-1 bg-transparent px-2 text-[13px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-subtle)]" />
        <button type="submit" aria-label="Send" disabled={!text.trim()} className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--component-accent-fill)] text-white disabled:opacity-35">
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </form>
      <p className="truncate text-center text-[11px] text-[var(--text-secondary)]">{sent}</p>
    </div>
  );
}
