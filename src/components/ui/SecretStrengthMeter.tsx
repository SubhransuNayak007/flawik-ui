import React, { useMemo, useState } from 'react';
import { Check, Eye, EyeOff } from 'lucide-react';

export default function SecretStrengthMeter() {
  const [secret, setSecret] = useState('Mochi!2026');
  const [visible, setVisible] = useState(false);

  const checks = useMemo(
    () => [
      { label: 'At least 8 characters', ok: secret.length >= 8 },
      { label: 'Includes uppercase letter', ok: /[A-Z]/.test(secret) },
      { label: 'Includes a number', ok: /\d/.test(secret) },
      { label: 'Includes a symbol', ok: /[^A-Za-z0-9]/.test(secret) },
    ],
    [secret]
  );

  const score = checks.filter((c) => c.ok).length;
  const label = ['Empty', 'Weak', 'Fair', 'Strong', 'Locked'][score];

  return (
    <div className="w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="mb-2 flex items-center justify-between text-[12px]">
        <label htmlFor="flw-secret-field" className="font-semibold text-[var(--text-primary)]">
          Vault passphrase
        </label>
        <span className={`font-semibold ${score === 4 ? 'text-[var(--component-accent,#007aff)]' : 'text-[var(--text-secondary)]'}`}>
          {label}
        </span>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--elevated)] px-3 py-2 focus-within:border-[var(--component-accent,#007aff)]">
        <input
          id="flw-secret-field"
          type={visible ? 'text' : 'password'}
          value={secret}
          onChange={(e) => setSecret(e.target.value)}
          className="w-full bg-transparent text-[13px] text-[var(--text-primary)] outline-none"
        />
        <button
          type="button"
          aria-label={visible ? 'Hide passphrase' : 'Show passphrase'}
          onClick={() => setVisible((v) => !v)}
          className="rounded p-1 text-[var(--text-subtle)] outline-none hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          {visible ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-1.5" aria-hidden="true">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            className="h-1.5 rounded-full transition-colors"
            style={{
              backgroundColor:
                score >= step
                  ? score === 4
                    ? 'var(--component-accent, #007aff)'
                    : 'var(--text-primary)'
                  : 'var(--sunken)',
            }}
          />
        ))}
      </div>

      <ul className="mt-3 space-y-1.5">
        {checks.map((c) => (
          <li key={c.label} className="flex items-center gap-2 text-[12px]">
            <Check
              className={`h-3.5 w-3.5 ${c.ok ? 'text-[var(--component-accent,#007aff)]' : 'text-[var(--border-strong)]'}`}
              aria-hidden="true"
            />
            <span className={c.ok ? 'font-semibold text-[var(--text-primary)]' : 'text-[var(--text-subtle)]'}>
              {c.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
