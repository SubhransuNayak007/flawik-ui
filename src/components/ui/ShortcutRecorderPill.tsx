import React, { useEffect, useState } from 'react';
import { Keyboard, RotateCcw, X } from 'lucide-react';

export interface ShortcutRecorderPillProps {
  initialKeys?: string[];
  label?: string;
  onChange?: (keys: string[]) => void;
  className?: string;
}

const RESERVED = new Set(['Mod+W', 'Mod+T', 'Mod+Q']);

export default function ShortcutRecorderPill({
  initialKeys = ['Mod', 'K'],
  label = 'Open library search',
  onChange,
  className = '',
}: ShortcutRecorderPillProps) {
  const [keys, setKeys] = useState<string[]>(initialKeys);
  const [recording, setRecording] = useState(false);
  const [warning, setWarning] = useState('');

  useEffect(() => {
    if (!recording) return;
    const onKeyDown = (e: KeyboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.key === 'Escape') {
        setRecording(false);
        return;
      }
      const next: string[] = [];
      if (e.metaKey || e.ctrlKey) next.push('Mod');
      if (e.shiftKey) next.push('Shift');
      if (e.altKey) next.push('Alt');

      const raw = e.key;
      if (!['Meta', 'Control', 'Shift', 'Alt'].includes(raw)) {
        const pretty = raw.length === 1 ? raw.toUpperCase() : raw;
        next.push(pretty);
        const signature = next.join('+');
        if (RESERVED.has(signature)) {
          setWarning(`${signature} is reserved by your browser.`);
          return;
        }
        setWarning('');
        setKeys(next);
        onChange?.(next);
        setRecording(false);
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [onChange, recording]);

  return (
    <div className={`w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Keyboard className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" aria-hidden="true" />
          <span className="truncate text-[13px] font-semibold text-[var(--text-primary)]">{label}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setWarning('');
              setRecording((v) => !v);
            }}
            aria-pressed={recording}
            className={`inline-flex min-w-[92px] items-center justify-center gap-1 rounded-lg border px-2.5 py-1.5 text-[12px] font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              recording
                ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent,#007aff)]/10 text-[var(--component-accent,#007aff)]'
                : 'border-[var(--border-strong)] bg-[var(--sunken)] text-[var(--text-primary)] hover:border-[var(--text-primary)]'
            }`}
          >
            {recording ? (
              <span>Press keys</span>
            ) : keys.length ? (
              keys.map((k) => (
                <kbd
                  key={k}
                  className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[11px] font-semibold leading-none text-[var(--text-primary)]"
                >
                  {k === 'Mod' ? '⌘' : k}
                </kbd>
              ))
            ) : (
              <span className="text-[var(--text-subtle)]">Unset</span>
            )}
          </button>

          <button
            type="button"
            aria-label="Clear shortcut"
            onClick={() => {
              setKeys([]);
              setWarning('');
              setRecording(false);
              onChange?.([]);
            }}
            className="rounded-lg p-1.5 text-[var(--text-secondary)] outline-none transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Reset shortcut"
            onClick={() => {
              setKeys(initialKeys);
              setWarning('');
              setRecording(false);
              onChange?.(initialKeys);
            }}
            className="rounded-lg p-1.5 text-[var(--text-secondary)] outline-none transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {warning ? (
        <p className="mt-2.5 text-[12px] font-semibold text-[var(--text-primary)]">{warning}</p>
      ) : (
        <p className="mt-2.5 text-[12px] text-[var(--text-secondary)]">
          {recording ? 'Listening for a key combo. Press Esc to cancel.' : 'Click the shortcut pill to record a new combo.'}
        </p>
      )}
    </div>
  );
}
