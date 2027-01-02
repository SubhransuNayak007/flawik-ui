// Adapted from Lightswind UI (https://github.com/codingstella/Lightswind-UI-Library, MIT)
import React, { useState } from 'react';
import { cn } from './lw/cn';

export function Form({ className }: { className?: string }) {
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Enter a cat name of at least 2 characters.');
      setSaved(false);
      return;
    }
    setError('');
    setSaved(true);
  };

  return (
    <form
      onSubmit={onSubmit}
      className={cn('w-full max-w-[340px] space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5', className)}
    >
      <div>
        <label htmlFor="lw-form-name" className="mb-1 block text-[12px] font-semibold text-[var(--text-primary)]">
          Cat name
        </label>
        <input
          id="lw-form-name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (error) setError('');
          }}
          placeholder="Miso"
          className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)]"
        />
        {error && <p className="mt-1 text-[11px] font-medium text-[var(--text-primary)]">{error}</p>}
      </div>
      <div>
        <label htmlFor="lw-form-note" className="mb-1 block text-[12px] font-semibold text-[var(--text-primary)]">
          Favorite perch
        </label>
        <textarea
          id="lw-form-note"
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="East windowsill"
          className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)]"
        />
      </div>
      <div className="flex items-center justify-between">
        <button
          type="submit"
          className="rounded-lg bg-[var(--component-accent-fill)] px-4 py-2 text-[13px] font-semibold text-white hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)]"
        >
          Save card
        </button>
        {saved && <span className="text-[12px] font-medium text-[var(--text-secondary)]">Saved {name}</span>}
      </div>
    </form>
  );
}

export default Form;
