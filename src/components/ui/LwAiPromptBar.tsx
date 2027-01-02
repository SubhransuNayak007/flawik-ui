// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
import { ArrowUp, Paperclip } from 'lucide-react';
export function AiPromptBar() {
  const [text, setText] = useState('');
  const [model, setModel] = useState('Fast');
  const [sent, setSent] = useState('');
  const send = () => { if (!text.trim()) return; setSent(text.trim()); setText(''); };
  return (
    <div className="w-full max-w-[420px] space-y-2">
      <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-3 shadow-sm">
        <textarea rows={2} value={text} onChange={e => setText(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
          placeholder="Ask about a component or use /commands..."
          className="w-full resize-none bg-transparent text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:outline-none" />
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <button type="button" aria-label="Attach file" className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--sunken)]"><Paperclip className="h-3.5 w-3.5" /></button>
            <button type="button" onClick={() => setModel(m => m === 'Fast' ? 'Deep' : 'Fast')} className="rounded-lg border border-[var(--border)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] hover:bg-[var(--sunken)]">{model}</button>
          </div>
          <button type="button" onClick={send} aria-label="Send prompt" className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors ${text.trim() ? 'bg-[var(--component-accent-fill)] text-white' : 'bg-[var(--sunken)] text-[var(--text-subtle)]'}`}>
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
      {sent && <p className="px-1 text-[11px] text-[var(--text-secondary)]">Queued on {model}: {sent}</p>}
    </div>
  );
}
export default AiPromptBar;