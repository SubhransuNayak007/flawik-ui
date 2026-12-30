import React, { useState } from 'react';
import { Check, RefreshCw, Upload, X } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutFileUpload — interactive multi-state uploader simulating progress,
 * completion, error retry, and file removal.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutFileUpload({ className = '' }) {
  const [items, setItems] = useState([
    { id: 'u1', name: 'flawik-tokens.css', size: '12 kB', state: 'done', pct: 100 },
    { id: 'u2', name: 'cat-portraits.zip', size: '2.4 MB', state: 'retry', pct: 46 },
  ]);

  const addBatch = () => {
    const id = `u-${Date.now()}`;
    setItems((prev) => [{ id, name: `specimen-${prev.length + 1}.jsx`, size: '9 kB', state: 'done', pct: 100 }, ...prev.slice(0, 3)]);
  };

  const retry = (id) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, state: 'done', pct: 100 } : it)));
  };

  const remove = (id) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  return (
    <div className={`w-full max-w-[400px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-center justify-between pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">File Upload</p>
          <p className="text-[11px] tabular-nums text-[var(--text-secondary)]">{items.length} queued items</p>
        </div>
        <button
          type="button"
          onClick={addBatch}
          className={`flex items-center gap-1.5 rounded-xl bg-[var(--component-accent-fill)] px-3 py-1.5 text-[11px] font-semibold text-white ${FOCUS}`}
        >
          <Upload className="h-3 w-3" />
          Add file
        </button>
      </div>

      <div className="space-y-2">
        {items.map((it) => (
          <div key={it.id} className="rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-3">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate font-mono text-[11px] font-semibold text-[var(--text-primary)]">{it.name}</p>
                <p className="font-mono text-[10px] text-[var(--text-subtle)]">
                  {it.size}, {it.state === 'done' ? 'Uploaded' : 'Paused — retry'}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                {it.state === 'done' ? (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--component-accent)]/12 text-[var(--component-accent)]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => retry(it.id)}
                    aria-label={`Retry ${it.name}`}
                    className={`flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] ${FOCUS}`}
                  >
                    <RefreshCw className="h-3 w-3" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => remove(it.id)}
                  aria-label={`Remove ${it.name}`}
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[var(--text-subtle)] hover:text-[var(--text-primary)] ${FOCUS}`}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--sunken)]">
              <div
                aria-hidden="true"
                className={`h-full w-full origin-left rounded-full transition-transform ${
                  it.state === 'done' ? 'bg-[var(--component-accent)]' : 'bg-[var(--text-primary)]'
                }`}
                style={{ transform: `scaleX(${it.pct / 100})` }}
              />
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <p className="rounded-2xl border border-[var(--border)] bg-[var(--sunken)] py-8 text-center text-[12px] text-[var(--text-secondary)]">
            No files in queue. Click Add file above.
          </p>
        )}
      </div>
    </div>
  );
}
