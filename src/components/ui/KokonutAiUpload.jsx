import React, { useState } from 'react';
import { Check, FileText, Upload, X } from 'lucide-react';

const DEMO_FILES = [
  { id: '1', name: 'tabby-field-notes.pdf', size: '1.4 MB', progress: 1, status: 'done' },
  { id: '2', name: 'east-window-sketch.png', size: '820 KB', progress: 0.68, status: 'uploading' },
];

/**
 * KokonutAiUpload — file attachment dropzone with per-file upload progress and removal.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiUpload({ onUse, className = '' }) {
  const [files, setFiles] = useState(DEMO_FILES);

  const addSample = () => {
    setFiles((prev) => [
      ...prev.slice(0, 3),
      { id: String(Date.now()), name: `cat-folio-${prev.length + 1}.md`, size: '42 KB', progress: 1, status: 'done' },
    ]);
  };

  return (
    <div className={`w-full max-w-[350px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <button
        type="button"
        onClick={addSample}
        className="flex w-full cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--sunken)] px-4 py-4 text-center hover:bg-[var(--elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        <Upload className="h-4 w-4 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
        <span className="text-[12px] font-semibold text-[var(--text-primary)]">Attach cat folio</span>
        <span className="text-[11px] text-[var(--text-subtle)]">Click to add sample file</span>
      </button>

      <div className="mt-3 space-y-2">
        {files.map((f) => (
          <div key={f.id} className="flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2">
            <FileText className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[12px] font-semibold text-[var(--text-primary)]">{f.name}</div>
              <div className="text-[10px] text-[var(--text-subtle)]">
                {f.size} · {f.status === 'done' ? 'Ready' : `${Math.round(f.progress * 100)}%`}
              </div>
            </div>
            {f.status === 'done' && <Check className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" />}
            <button
              type="button"
              aria-label={`Remove ${f.name}`}
              onClick={() => setFiles((prev) => prev.filter((x) => x.id !== f.id))}
              className="cursor-pointer rounded p-1 text-[var(--text-subtle)] hover:text-[var(--text-primary)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        disabled={files.length === 0}
        onClick={() => onUse?.(files)}
        className="mt-3 h-8 w-full cursor-pointer rounded-lg bg-[var(--accent)] text-[12px] font-semibold text-[var(--accent-contrast)] disabled:opacity-40"
      >
        Use {files.length} file{files.length === 1 ? '' : 's'}
      </button>
    </div>
  );
}
