import React, { useEffect, useRef, useState } from 'react';
import { Check, Pencil } from 'lucide-react';

export interface InlineEditableTitleProps {
  initialValue?: string;
  onSave?: (value: string) => void;
  className?: string;
}

export default function InlineEditableTitle({
  initialValue = 'Window Sill Field Guide',
  onSave,
  className = '',
}: InlineEditableTitleProps) {
  const [value, setValue] = useState(initialValue);
  const [draft, setDraft] = useState(initialValue);
  const [editing, setEditing] = useState(false);
  const [savedFlag, setSavedFlag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  const commit = () => {
    const cleaned = draft.trim() || initialValue;
    setValue(cleaned);
    setDraft(cleaned);
    setEditing(false);
    onSave?.(cleaned);
    setSavedFlag(true);
    window.setTimeout(() => setSavedFlag(false), 1600);
  };

  return (
    <div className={`flex w-full max-w-md flex-col gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 ${className}`}>
      <span className="text-[11px] font-semibold text-[var(--text-subtle)]">Document title</span>
      {editing ? (
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commit();
            if (e.key === 'Escape') {
              setDraft(value);
              setEditing(false);
            }
          }}
          aria-label="Edit document title"
          className="w-full rounded-lg border border-[var(--component-accent,#007aff)] bg-[var(--elevated)] px-2.5 py-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] outline-none"
        />
      ) : (
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="group flex items-center justify-between gap-2 rounded-lg px-2 py-1 text-left outline-none transition-colors hover:bg-[var(--sunken)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <span className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            {value}
          </span>
          <Pencil
            className="h-4 w-4 shrink-0 text-[var(--text-subtle)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
            aria-hidden="true"
          />
        </button>
      )}
      <div className="h-4 text-[12px] text-[var(--text-secondary)]" aria-live="polite">
        {editing ? (
          <span>Press Enter to save or Esc to revert.</span>
        ) : savedFlag ? (
          <span className="inline-flex items-center gap-1 font-semibold text-[var(--component-accent,#007aff)]">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Saved
          </span>
        ) : (
          <span>Click the title to rename inline.</span>
        )}
      </div>
    </div>
  );
}
