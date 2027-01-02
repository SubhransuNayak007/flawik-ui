// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
import { Folder, FolderOpen } from 'lucide-react';
const FOLDERS = [
  { name: 'Tokens', files: ['index.css', 'lw-tokens.css'] },
  { name: 'Cursors', files: ['Smokey.tsx', 'Sparkle.tsx'] },
  { name: 'Shaders', files: ['Aurora.tsx', 'Plasma.tsx'] },
];
export function LwFeatureFolders() {
  const [open, setOpen] = useState(0);
  return (
    <div className="grid w-full max-w-[380px] grid-cols-3 gap-2.5">
      {FOLDERS.map((f, i) => {
        const active = open === i;
        return (
          <button key={f.name} type="button" onClick={() => setOpen(i)}
            className={`flex flex-col items-start rounded-2xl border p-3 text-left transition-colors ${active ? 'border-[var(--component-accent)] bg-[var(--surface)] shadow-md' : 'border-[var(--border)] bg-[var(--sunken)]'}`}>
            {active ? <FolderOpen className="h-5 w-5 text-[var(--component-accent)]" /> : <Folder className="h-5 w-5 text-[var(--text-subtle)]" />}
            <span className="mt-2 text-[12px] font-semibold text-[var(--text-primary)]">{f.name}</span>
            <span className="mt-1 font-mono text-[10px] text-[var(--text-subtle)]">{f.files.length} files</span>
          </button>
        );
      })}
    </div>
  );
}
export default LwFeatureFolders;
