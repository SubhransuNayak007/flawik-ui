import React, { useState } from 'react';
import HeroUiForm from './HeroUiForm';
import HeroUiInput from './HeroUiInput';

export default function HeroUiFormShowcase() {
  const [name, setName] = useState('Biscuit');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HeroUiForm onSubmit={handleSubmit} className="w-72 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
          <span>Cat name</span>
          <HeroUiInput
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter cat name"
            fullWidth
            required
          />
        </label>
        <button
          type="submit"
          className="w-full rounded-xl bg-[var(--component-accent-fill,#0071EB)] px-4 py-2 text-sm font-semibold text-[var(--text-inverse)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          {saved ? 'Saved to library' : 'Save cat'}
        </button>
      </HeroUiForm>
    </div>
  );
}
