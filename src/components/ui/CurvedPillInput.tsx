import React, { useState } from 'react';
import { ArrowUp, Search } from 'lucide-react';

export interface CurvedPillInputProps {
  placeholder?: string;
  onSubmit?: (value: string) => void;
  className?: string;
}

export default function CurvedPillInput({
  placeholder = 'Ask about a component or cat nap...',
  onSubmit,
  className = '',
}: CurvedPillInputProps) {
  const [value, setValue] = useState('');
  const [focused, setFocused] = useState(false);
  const [sent, setSent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = value.trim();
    if (!clean) return;
    onSubmit?.(clean);
    setSent(clean);
    setValue('');
  };

  return (
    <div className={`flex w-full max-w-md flex-col items-center gap-3 ${className}`}>
      <form
        onSubmit={handleSubmit}
        className="flex w-full items-center gap-2 rounded-[28px] border bg-[var(--surface)] py-2 pl-4 pr-2 transition-shadow"
        style={{
          borderColor: focused ? 'var(--component-accent, #007aff)' : 'var(--border-strong)',
          boxShadow: focused
            ? '0 0 0 4px rgba(0, 122, 255, 0.14), 0 10px 26px rgba(0, 0, 0, 0.06)'
            : '0 6px 18px rgba(0, 0, 0, 0.05)',
        }}
      >
        <Search className="h-4 w-4 shrink-0 text-[var(--text-subtle)]" aria-hidden="true" />
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          aria-label={placeholder}
          className="w-full bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] outline-none"
        />
        <button
          type="submit"
          aria-label="Submit query"
          disabled={!value.trim()}
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full outline-none transition-transform active:scale-90 focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
            value.trim()
              ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
              : 'bg-[var(--sunken)] text-[var(--text-subtle)]'
          }`}
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
      <p className="h-4 text-[12px] text-[var(--text-secondary)]" aria-live="polite">
        {sent ? `Submitted: “${sent}”` : 'Focus to expand the curved hairline halo.'}
      </p>
    </div>
  );
}
