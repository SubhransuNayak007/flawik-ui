import React, { useState } from 'react';
import { Check, CreditCard, Lock } from 'lucide-react';

function formatCard(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

/**
 * KokonutCardField — single-line formatted card input with brand detection and patron pass checkout.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutCardField({
  amount = 12,
  label = 'Library Patron Pass',
  onPay,
  className = '',
}) {
  const [number, setNumber] = useState('4242 4242 4242 4242');
  const [expiry, setExpiry] = useState('08/29');
  const [cvc, setCvc] = useState('424');
  const [paid, setPaid] = useState(false);

  const digits = number.replace(/\D/g, '');
  const brand = digits.startsWith('4') ? 'Visa' : digits.startsWith('5') ? 'Mastercard' : 'Card';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (digits.length < 12) return;
    setPaid(true);
    onPay?.({ brand, last4: digits.slice(-4), expiry });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`w-full max-w-[340px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[13px] font-semibold text-[var(--text-primary)]">{label}</span>
        <span className="text-[13px] font-semibold text-[var(--text-primary)] tabular-nums">${amount}</span>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 focus-within:ring-2 focus-within:ring-[var(--component-accent,#007aff)]">
        <CreditCard className="h-4 w-4 shrink-0 text-[var(--text-subtle)]" aria-hidden="true" />
        <input
          type="text"
          inputMode="numeric"
          aria-label="Card number"
          value={number}
          onChange={(e) => {
            setPaid(false);
            setNumber(formatCard(e.target.value));
          }}
          className="min-w-0 flex-1 bg-transparent text-[13px] text-[var(--text-primary)] tabular-nums focus:outline-none"
        />
        <input
          type="text"
          aria-label="Expiry"
          value={expiry}
          onChange={(e) => setExpiry(e.target.value.slice(0, 5))}
          className="w-12 bg-transparent text-center text-[12px] text-[var(--text-secondary)] tabular-nums focus:outline-none"
        />
        <input
          type="text"
          aria-label="Security code"
          value={cvc}
          onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
          className="w-9 bg-transparent text-center text-[12px] text-[var(--text-secondary)] tabular-nums focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="mt-3 flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[var(--component-accent-fill,#0071eb)] text-[13px] font-semibold text-white hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        {paid ? <Check className="h-4 w-4" aria-hidden="true" /> : <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
        {paid ? `${brand} ···${digits.slice(-4)} verified` : `Sponsor $${amount}`}
      </button>
    </form>
  );
}
