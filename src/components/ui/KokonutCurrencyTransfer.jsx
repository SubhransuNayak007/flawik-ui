import React, { useState } from 'react';
import { ArrowLeftRight, Check } from 'lucide-react';

const RATES = {
  Treats: 1,
  Naps: 0.25,
  Pages: 3.5,
  Yarn: 0.5,
};

const UNITS = Object.keys(RATES);
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutCurrencyTransfer — interactive unit converter card adapted to cat
 * library units (Treats, Naps, Pages, Yarn) with swap button and confirmation state.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutCurrencyTransfer({ className = '' }) {
  const [amount, setAmount] = useState(24);
  const [from, setFrom] = useState('Treats');
  const [to, setTo] = useState('Naps');
  const [done, setDone] = useState(false);

  const converted = ((Number(amount) || 0) * RATES[to]) / RATES[from];

  const swap = () => {
    setFrom(to);
    setTo(from);
    setDone(false);
  };

  return (
    <div className={`w-full max-w-[380px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <p className="pb-3 text-[14px] font-semibold text-[var(--text-primary)]">Unit Transfer</p>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--elevated)] px-3.5 py-3">
          <input
            type="number"
            min={0}
            value={amount}
            onChange={(e) => { setAmount(e.target.value); setDone(false); }}
            aria-label="Source amount"
            className={`w-28 bg-transparent font-mono text-[22px] font-semibold tabular-nums text-[var(--text-primary)] ${FOCUS}`}
          />
          <select
            value={from}
            onChange={(e) => { setFrom(e.target.value); setDone(false); }}
            aria-label="Source unit"
            className={`rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] ${FOCUS}`}
          >
            {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>

        <div className="flex justify-center -my-1">
          <button
            type="button"
            onClick={swap}
            aria-label="Swap units"
            className={`z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--component-accent)] shadow-sm transition-transform hover:scale-105 active:scale-95 ${FOCUS}`}
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--sunken)] px-3.5 py-3">
          <span className="font-mono text-[22px] font-semibold tabular-nums text-[var(--text-primary)]">
            {converted.toFixed(2)}
          </span>
          <select
            value={to}
            onChange={(e) => { setTo(e.target.value); setDone(false); }}
            aria-label="Target unit"
            className={`rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] ${FOCUS}`}
          >
            {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-[var(--text-subtle)]">
        <span>1 {from.replace(/s$/, '')} = {(RATES[to] / RATES[from]).toFixed(2)} {to}</span>
        <span>Zero fee</span>
      </div>

      <button
        type="button"
        onClick={() => setDone(true)}
        className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-2xl py-2.5 text-[13px] font-semibold transition-colors ${
          done
            ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
            : 'bg-[var(--component-accent-fill)] text-white'
        } ${FOCUS}`}
      >
        {done && <Check className="h-4 w-4" />}
        {done ? `Converted to ${converted.toFixed(2)} ${to}` : 'Confirm transfer'}
      </button>
    </div>
  );
}
