import React, { useState } from 'react';
import { FileText, Upload } from 'lucide-react';

/**
 * Dropzone — drag-and-drop file upload card with active highlight and
 * file list preview. Adapted from shadcnblocks/kibo (MIT).
 */
export default function Dropzone({ className = '' }) {
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState(['miso-photo.png']);

  const add = (list) => {
    const names = Array.from(list || []).map((f) => f.name);
    if (names.length) setFiles((prev) => [...names, ...prev].slice(0, 3));
  };

  return (
    <div className={`flex w-full max-w-[380px] flex-col gap-3 ${className}`}>
      <label
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); add(e.dataTransfer.files); }}
        className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[24px] border border-dashed px-6 py-8 text-center transition-colors ${
          dragging
            ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent,#007aff)]/10'
            : 'border-[var(--border-strong)] bg-[var(--surface)] hover:bg-[var(--elevated)]/60'
        }`}
      >
        <Upload className="h-6 w-6 text-[var(--text-secondary)]" aria-hidden="true" />
        <span className="text-[13.5px] font-semibold text-[var(--text-primary)]">Drop cat photos here</span>
        <span className="text-[12px] text-[var(--text-subtle)]">or click to choose files</span>
        <input type="file" multiple className="sr-only" onChange={(e) => add(e.target.files)} />
      </label>
      <ul className="flex flex-col gap-1.5">
        {files.map((name, i) => (
          <li key={`${name}-${i}`} className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[12.5px] text-[var(--text-primary)]">
            <FileText className="h-3.5 w-3.5 shrink-0 text-[var(--text-subtle)]" />
            <span className="truncate">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
