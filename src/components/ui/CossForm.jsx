import React, { useState } from 'react';

/**
 * CossForm — accessible validated mini form displaying crisp inline error/success copy.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossForm() {
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (name.trim().length < 2) setMsg('Enter at least 2 characters.');
    else setMsg(`Saved "${name.trim()}".`);
  };

  return (
    <form onSubmit={submit} className="w-full max-w-[300px] space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <div>
        <label htmlFor="coss-form-in" className="block text-[12px] font-semibold text-[var(--text-primary)]">Room label</label>
        <input id="coss-form-in" value={name} onChange={(e) => { setName(e.target.value); setMsg(''); }} placeholder="East windowsill" className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-2 text-[13px] text-[var(--text-primary)] outline-none focus:border-[var(--component-accent)]" />
      </div>
      <button type="submit" className="w-full rounded-xl bg-[var(--component-accent-fill)] py-2 text-[13px] font-semibold text-white">Save room</button>
      {msg && <p className="text-[12px] font-semibold text-[var(--component-accent)]">{msg}</p>}
    </form>
  );
}
