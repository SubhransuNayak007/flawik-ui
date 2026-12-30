import React, { useState } from 'react';
import { Bold, Italic, Code } from 'lucide-react';

/**
 * KiboEditor — compact rich-note composer card with live formatting state toggles.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboEditor() {
  const [text, setText] = useState('Afternoon nap log: sunny east windowsill for 90 minutes.');
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const [mono, setMono] = useState(false);

  return (
    <div className="w-full max-w-[350px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      <div className="flex items-center gap-1 border-b border-[var(--border)] bg-[var(--sunken)] p-2">
        {[
          { key: 'b', Icon: Bold, active: bold, toggle: () => setBold((v) => !v), label: 'Bold' },
          { key: 'i', Icon: Italic, active: italic, toggle: () => setItalic((v) => !v), label: 'Italic' },
          { key: 'm', Icon: Code, active: mono, toggle: () => setMono((v) => !v), label: 'Monospace' },
        ].map(({ key, Icon, active, toggle, label }) => (
          <button
            key={key}
            type="button"
            aria-label={label}
            aria-pressed={active}
            onClick={toggle}
            className={`rounded-lg p-1.5 ${active ? 'bg-[var(--component-accent-fill)] text-white' : 'text-[var(--text-secondary)] hover:bg-[var(--surface)]'}`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ))}
      </div>
      <textarea
        rows={3}
        value={text}
        onChange={(e) => setText(e.target.value)}
        className={`w-full resize-none bg-transparent p-3.5 text-[13px] leading-relaxed text-[var(--text-primary)] outline-none ${bold ? 'font-semibold' : ''} ${italic ? 'italic' : ''} ${mono ? 'font-mono' : ''}`}
      />
    </div>
  );
}
