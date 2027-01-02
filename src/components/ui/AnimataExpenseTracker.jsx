import React, { useMemo } from 'react';
import { WalletIcon } from 'lucide-react';

const cn = (...c) => c.filter(Boolean).join(' ');

const DEFAULT_SPENDING = [
  { day: 'M', amount: 70 },
  { day: 'T', amount: 16 },
  { day: 'W', amount: 50 },
  { day: 'T', amount: 30 },
  { day: 'F', amount: 128 },
  { day: 'Sa', amount: 20 },
  { day: 'Su', amount: 60 },
];

/**
 * AnimataExpenseTracker — weekly bar-fill widget with hover-focus dimming and tabular total readout.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataExpenseTracker({
  spending = DEFAULT_SPENDING,
  className = '',
}) {
  const totalSpending = spending.reduce((acc, item) => acc + item.amount, 0);
  const maxAmount = Math.max(1, ...spending.map((s) => s.amount));
  const periodLabel = useMemo(() => {
    const now = new Date();
    return `${now.toLocaleString('default', { month: 'long' })} ${now.getFullYear()}`;
  }, []);

  return (
    <div
      className={cn(
        'flex size-52 flex-col rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text-primary)] shadow-md',
        className,
      )}
    >
      <div className="flex shrink-0 items-center justify-between">
        <p className="text-[14px] font-semibold leading-none text-[var(--text-primary)]">{periodLabel}</p>
        <WalletIcon className="size-[15px] text-[var(--text-secondary)]" strokeWidth={2} aria-hidden="true" />
      </div>
      <div className="group/expense mt-3 flex flex-1 items-end justify-between">
        {spending.map((item, index) => (
          <div
            key={index}
            className="flex cursor-pointer flex-col items-center transition-opacity hover:!opacity-100 group-hover/expense:opacity-45"
          >
            <div className="mb-1 text-[12px] leading-none text-[var(--text-secondary)]">{item.day}</div>
            <div className="relative h-20 w-3 overflow-hidden rounded-full bg-[var(--sunken)]">
              <div
                className="absolute inset-0 origin-bottom rounded-full bg-[var(--component-accent-fill)]"
                style={{ transform: `scaleY(${item.amount / maxAmount})` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex shrink-0 items-baseline justify-between gap-2">
        <p className="text-[12px] leading-none text-[var(--text-secondary)]">This week</p>
        <p className="text-[20px] font-semibold leading-none tabular-nums tracking-tight text-[var(--text-primary)]">
          ${Intl.NumberFormat().format(totalSpending)}
        </p>
      </div>
    </div>
  );
}
