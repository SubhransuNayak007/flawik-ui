import React, { useState } from 'react';
import { Check, MessageSquare } from 'lucide-react';

/**
 * CultPopoverForm — compact feedback button opening an inline submit note form.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultPopoverForm() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [note, setNote] = useState('');

  const send = (e) => {
    e.preventDefault();
    if (!note.trim()) return;
    setSent(true);
    setOpen(false);
    setNote('');
  };

  if (sent) {
    return (
      <button
        type="button"
        onClick={() => setSent(false)}
        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--component-accent)] bg-[var(--component-accent)]/12 px-4 py-2 text-[13px] font-semibold text-[var(--component-accent)]"
      >
        <Check className="h-4 w-4" aria-hidden="true" /> Feedback sent
      </button>
    );
  }

  return open ? (
    <form onSubmit={send} className="w-[260px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-lg">
      <textarea
        rows={2}
        autoFocus
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Share a quick thought..."
        className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-2 text-[12px] text-[var(--text-primary)] outline-none focus:border-[var(--component-accent)]"
      />
      <div className="mt-2 flex justify-end gap-1.5">
        <button type="button" onClick={() => setOpen(false)} className="rounded-lg px-2.5 py-1 text-[12px] text-[var(--text-secondary)]">Cancel</button>
        <button type="submit" className="rounded-lg bg-[var(--component-accent-fill)] px-3 py-1 text-[12px] font-semibold text-white">Send</button>
      </div>
    </form>
  ) : (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[13px] font-semibold text-[var(--text-primary)] shadow-xs focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
    >
      <MessageSquare className="h-3.5 w-3.5 text-[var(--component-accent)]" aria-hidden="true" />
      Feedback
    </button>
  );
}
