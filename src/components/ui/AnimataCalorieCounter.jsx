import React from 'react';

const cn = (...c) => c.filter(Boolean).join(' ');

function RingProgress({ progress, size = 160, stroke = 14 }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - Math.min(100, Math.max(0, progress)) / 100);
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="size-full -rotate-90" aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--sunken)" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--component-accent)"
        strokeWidth={stroke}
        strokeDasharray={c}
        strokeDashoffset={offset}
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * AnimataCalorieCounter — wide daily intake widget pairing a target summary card with a radial progress ring.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataCalorieCounter({
  className = '',
  goal = 320,
  fulfilled = 210,
  avatarUrl = '/images/cats/moon-cat.jpg',
  weekday = 'Monday',
  dateLabel = '25 October',
}) {
  const progress = goal > 0 ? Math.min(100, (fulfilled / goal) * 100) : 0;

  return (
    <div
      className={cn(
        'flex h-48 w-full max-w-[400px] shrink-0 gap-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text-primary)] shadow-md',
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[15px] font-semibold leading-none text-[var(--text-primary)]">
              {weekday}
            </p>
            <p className="mt-1.5 truncate text-[12px] leading-none text-[var(--text-secondary)]">
              {dateLabel}
            </p>
          </div>
          <img
            alt="Cat avatar"
            src={avatarUrl}
            className="size-8 shrink-0 rounded-full border border-[var(--border)] object-cover"
          />
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 rounded-2xl bg-[var(--sunken)] px-3 py-3">
          <p className="text-[12px] leading-none text-[var(--text-secondary)]">Daily goal</p>
          <p className="text-[14px] font-semibold leading-none tabular-nums text-[var(--component-accent)]">
            {goal.toLocaleString()} kcal
          </p>
        </div>
      </div>

      <div className="relative grid size-40 shrink-0 place-items-center">
        <div className="col-start-1 row-start-1 size-40">
          <RingProgress progress={progress} size={160} stroke={14} />
        </div>
        <div className="col-start-1 row-start-1 flex flex-col items-center text-center">
          <p className="text-[28px] font-semibold leading-none tabular-nums tracking-tight text-[var(--text-primary)]">
            {fulfilled.toLocaleString()}
          </p>
          <p className="mt-1 text-[12px] leading-none text-[var(--text-secondary)]">kcal today</p>
        </div>
      </div>
    </div>
  );
}
