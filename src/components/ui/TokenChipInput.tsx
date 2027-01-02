import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function TokenChipInput() {
  const [tags, setTags] = useState<string[]>(['react', 'monochrome', 'cats']);
  const [input, setInput] = useState('');

  const addTag = (raw: string) => {
    const clean = raw.trim().toLowerCase().replace(/,/g, '');
    if (!clean || tags.includes(clean) || tags.length >= 8) return;
    setTags((prev) => [...prev, clean]);
    setInput('');
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(input);
    } else if (e.key === 'Backspace' && !input && tags.length > 0) {
      setTags((prev) => prev.slice(0, -1));
    }
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="mb-2 flex items-center justify-between text-[12px]">
        <label htmlFor="flw-token-input" className="font-semibold text-[var(--text-primary)]">
          Component tags
        </label>
        <span className="text-[var(--text-subtle)]" style={{ fontVariantNumeric: 'tabular-nums' }}>
          {tags.length} / 8
        </span>
      </div>

      <div className="flex min-h-[46px] flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--elevated)] p-2 focus-within:border-[var(--component-accent,#007aff)]">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-full bg-[var(--surface)] px-2.5 py-1 text-[12px] font-semibold text-[var(--text-primary)] ring-1 ring-[var(--border)]"
          >
            <span>{tag}</span>
            <button
              type="button"
              aria-label={`Remove ${tag}`}
              onClick={() => setTags((prev) => prev.filter((t) => t !== tag))}
              className="rounded-full p-0.5 text-[var(--text-subtle)] outline-none hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          </span>
        ))}
        <input
          id="flw-token-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          onBlur={() => addTag(input)}
          placeholder={tags.length >= 8 ? 'Max tags reached' : 'Type and press Enter'}
          disabled={tags.length >= 8}
          className="min-w-[120px] flex-1 bg-transparent px-1 py-0.5 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] outline-none"
        />
      </div>
    </div>
  );
}
