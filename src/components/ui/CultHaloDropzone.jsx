import React, { useState } from 'react';
import { Check, FileUp, Trash2 } from 'lucide-react';

const SEED_FILES = [
  { id: 'f1', name: 'orb-shader-notes.md', size: '18 kB', pct: 100 },
  { id: 'f2', name: 'cat-nap-dataset.json', size: '42 kB', pct: 78 },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * CultHaloDropzone — interactive upload dropzone with blue focus halo, live
 * drag-over state, simulated file additions, and GPU scaleX progress bars.
 * Inspired by nolly-studio/cult-ui (MIT).
 */
export default function CultHaloDropzone({ className = '' }) {
  const [files, setFiles] = useState(SEED_FILES);
  const [dragOver, setDragOver] = useState(false);

  const addFile = (name = `specimen-${files.length + 1}.tsx`) => {
    setFiles((prev) => [
      { id: `f-${Date.now()}-${Math.random()}`, name, size: `${12 + prev.length * 7} kB`, pct: 100 },
      ...prev.slice(0, 3),
    ]);
  };

  const remove = (id) => setFiles((prev) => prev.filter((f) => f.id !== id));

  return (
    <div className={`w-full max-w-[420px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <button
        type="button"
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const dropped = e.dataTransfer?.files?.[0]?.name;
          addFile(dropped || 'dropped-specimen.jsx');
        }}
        onClick={() => addFile()}
        className={`flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-7 text-center transition-colors ${
          dragOver
            ? 'border-[var(--component-accent)] bg-[var(--component-accent)]/10 shadow-[0_0_24px_rgba(0,122,255,0.25)]'
            : 'border-[var(--border-strong)] bg-[var(--elevated)] hover:border-[var(--component-accent)]'
        } ${FOCUS}`}
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--component-accent)]/12 text-[var(--component-accent)]">
          <FileUp className="h-5 w-5" />
        </span>
        <p className="mt-2.5 text-[13px] font-semibold text-[var(--text-primary)]">
          Drop files or click to queue
        </p>
        <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">Accepts TSX, JSX, JSON, and Markdown</p>
      </button>

      <div className="mt-3 space-y-2">
        {files.map((f) => (
          <div key={f.id} className="rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-2">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate font-mono text-[11px] font-semibold text-[var(--text-primary)]">{f.name}</span>
              <div className="flex shrink-0 items-center gap-2">
                <span className="font-mono text-[10px] tabular-nums text-[var(--text-subtle)]">{f.size}</span>
                {f.pct === 100 && <Check className="h-3.5 w-3.5 text-[var(--component-accent)]" />}
                <button
                  type="button"
                  onClick={() => remove(f.id)}
                  aria-label={`Remove ${f.name}`}
                  className={`text-[var(--text-subtle)] hover:text-[var(--text-primary)] ${FOCUS}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-[var(--border)]">
              <div
                aria-hidden="true"
                className="h-full w-full origin-left rounded-full bg-[var(--component-accent)] transition-transform"
                style={{ transform: `scaleX(${f.pct / 100})` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
