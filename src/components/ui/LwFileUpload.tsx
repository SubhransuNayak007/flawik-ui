// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
import { UploadCloud, FileText, X } from 'lucide-react';
export function LwFileUpload() {
  const [files, setFiles] = useState<string[]>(['tokens-export.json']);
  const [drag, setDrag] = useState(false);
  return (
    <div className="w-full max-w-[320px] space-y-2.5">
      <div onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); const f = Array.from(e.dataTransfer.files).map((x) => x.name); if (f.length) setFiles((prev) => [...prev, ...f]); }}
        onClick={() => setFiles((prev) => [...prev, `specimen-${prev.length + 1}.tsx`])}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed p-5 text-center transition-colors ${drag ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)]/10' : 'border-[var(--border-strong)] bg-[var(--surface)] hover:bg-[var(--sunken)]'}`}>
        <UploadCloud className="h-6 w-6 text-[var(--component-accent)]" />
        <p className="mt-2 text-[13px] font-semibold text-[var(--text-primary)]">Drop files or click to queue</p>
        <p className="mt-0.5 text-[11px] text-[var(--text-subtle)]">TSX, CSS, JSON up to 10MB</p>
      </div>
      {files.map((f, i) => (
        <div key={`${f}-${i}`} className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[12px]">
          <span className="flex items-center gap-2 text-[var(--text-primary)]"><FileText className="h-3.5 w-3.5 text-[var(--text-subtle)]" />{f}</span>
          <button type="button" aria-label={`Remove ${f}`} onClick={() => setFiles((p) => p.filter((_, idx) => idx !== i))} className="text-[var(--text-subtle)] hover:text-[var(--text-primary)]"><X className="h-3.5 w-3.5" /></button>
        </div>
      ))}
    </div>
  );
}
export default LwFileUpload;
