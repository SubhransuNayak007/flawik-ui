import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Plus, X } from 'lucide-react';

const SEED = [
  { id: 1, name: 'bench-map.pdf', size: '1.2 MB' },
  { id: 2, name: 'cat-notes.md', size: '48 KB' },
];

/**
 * KokonutAiAttachment — interactive attachment tray with add/remove
 * file pills and spring layout reflow.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiAttachment({ className = '' }) {
  const [files, setFiles] = useState(SEED);

  const addSample = () => {
    setFiles((prev) => [
      ...prev,
      { id: Date.now(), name: `sunbeam-${prev.length + 1}.png`, size: '640 KB' },
    ]);
  };

  return (
    <div className={`w-full max-w-[350px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[12.5px] font-semibold text-[var(--text-primary)] tabular-nums">
          Attachments ({files.length})
        </span>
        <button
          type="button"
          onClick={addSample}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--sunken)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] hover:bg-[var(--border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <Plus className="h-3 w-3" aria-hidden="true" />
          Add file
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        <AnimatePresence initial={false}>
          {files.map((f) => (
            <motion.span
              key={f.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--sunken)] py-1.5 pl-2.5 pr-1.5 text-[11.5px]"
            >
              <FileText className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
              <span className="font-semibold text-[var(--text-primary)]">{f.name}</span>
              <span className="text-[var(--text-subtle)]">{f.size}</span>
              <button
                type="button"
                aria-label={`Remove ${f.name}`}
                onClick={() => setFiles((prev) => prev.filter((item) => item.id !== f.id))}
                className="ml-0.5 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-[var(--text-subtle)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
