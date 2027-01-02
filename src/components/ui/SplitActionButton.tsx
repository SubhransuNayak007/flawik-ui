import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';

export interface SplitActionOption {
  id: string;
  label: string;
  description: string;
}

export interface SplitActionButtonProps {
  options?: SplitActionOption[];
  onExecute?: (option: SplitActionOption) => void;
  className?: string;
}

const DEFAULT_OPTIONS: SplitActionOption[] = [
  { id: 'copy-tsx', label: 'Copy TSX', description: 'Standalone React + Tailwind file' },
  { id: 'copy-prompt', label: 'Copy AI prompt', description: 'Build instructions from scratch' },
  { id: 'save-cat', label: 'Save to shelf', description: 'Bookmark for your cat docs' },
];

export default function SplitActionButton({
  options = DEFAULT_OPTIONS,
  onExecute,
  className = '',
}: SplitActionButtonProps) {
  const [selectedId, setSelectedId] = useState(options[0]?.id ?? '');
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.id === selectedId) ?? options[0];

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const trigger = () => {
    if (!selected) return;
    onExecute?.(selected);
    setFeedback(`Ran: ${selected.label}`);
    window.setTimeout(() => setFeedback(''), 1800);
  };

  return (
    <div ref={rootRef} className={`relative inline-flex flex-col items-center gap-2 ${className}`}>
      <div className="inline-flex items-stretch overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--accent)] text-[var(--accent-contrast)] shadow-sm">
        <button
          type="button"
          onClick={trigger}
          className="px-4 py-2.5 text-[13px] font-semibold outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          {selected?.label}
        </button>
        <span className="w-px bg-[var(--accent-contrast)]/20" aria-hidden="true" />
        <button
          type="button"
          aria-label="Choose action"
          aria-expanded={open}
          aria-haspopup="menu"
          onClick={() => setOpen((v) => !v)}
          className="flex items-center justify-center px-2.5 outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
            className="absolute left-1/2 top-full z-30 mt-2 w-64 -translate-x-1/2 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-lg"
          >
            {options.map((option) => {
              const isSelected = option.id === selectedId;
              return (
                <button
                  key={option.id}
                  role="menuitemradio"
                  aria-checked={isSelected}
                  type="button"
                  onClick={() => {
                    setSelectedId(option.id);
                    setOpen(false);
                  }}
                  className="flex w-full items-start justify-between gap-2 rounded-xl px-3 py-2 text-left outline-none transition-colors hover:bg-[var(--sunken)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
                >
                  <div>
                    <p className="text-[13px] font-semibold text-[var(--text-primary)]">{option.label}</p>
                    <p className="text-[11px] text-[var(--text-secondary)]">{option.description}</p>
                  </div>
                  {isSelected && (
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--component-accent,#007aff)]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <span className="h-4 text-[12px] text-[var(--text-secondary)]" aria-live="polite">
        {feedback}
      </span>
    </div>
  );
}
