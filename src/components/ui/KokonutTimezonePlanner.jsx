import React, { useState } from 'react';

const ZONES = [
  { city: 'San Francisco', code: 'PST', offset: -8 },
  { city: 'London', code: 'GMT', offset: 0 },
  { city: 'Bengaluru', code: 'IST', offset: 5.5 },
  { city: 'Tokyo', code: 'JST', offset: 9 },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

function formatHour(utcHour, offset) {
  const raw = (utcHour + offset + 24) % 24;
  const h = Math.floor(raw);
  const m = Math.round((raw - h) * 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

/**
 * KokonutTimezonePlanner — interactive UTC hour scrubber aligning local times
 * and daytime overlap status across four global cities.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutTimezonePlanner({ className = '' }) {
  const [utc, setUtc] = useState(14);

  return (
    <div className={`w-full max-w-[430px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-center justify-between pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Timezone Planner</p>
          <p className="text-[11px] text-[var(--text-secondary)]">Scrub UTC to align reading sessions</p>
        </div>
        <span className="rounded-full bg-[var(--sunken)] px-2.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[var(--component-accent)]">
          UTC {String(utc).padStart(2, '0')}:00
        </span>
      </div>

      <div className="space-y-2">
        {ZONES.map((z) => {
          const local = (utc + z.offset + 24) % 24;
          const awake = local >= 8 && local <= 21;
          return (
            <div
              key={z.city}
              className={`flex items-center justify-between rounded-2xl border px-3.5 py-2.5 ${
                awake ? 'border-[var(--component-accent)]/35 bg-[var(--component-accent)]/5' : 'border-[var(--border)] bg-[var(--elevated)]'
              }`}
            >
              <div>
                <p className="text-[13px] font-semibold text-[var(--text-primary)]">{z.city}</p>
                <p className="font-mono text-[10px] text-[var(--text-subtle)]">{z.code}, {awake ? 'Awake' : 'Quiet hours'}</p>
              </div>
              <span className={`font-mono text-[18px] font-semibold tabular-nums ${awake ? 'text-[var(--component-accent)]' : 'text-[var(--text-secondary)]'}`}>
                {formatHour(utc, z.offset)}
              </span>
            </div>
          );
        })}
      </div>

      <label htmlFor="tz-scrub" className="mt-3.5 flex items-center gap-3">
        <span className="font-mono text-[11px] text-[var(--text-secondary)]">00</span>
        <input
          id="tz-scrub"
          type="range"
          min={0}
          max={23}
          step={1}
          value={utc}
          onChange={(e) => setUtc(Number(e.target.value))}
          className={`h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[var(--sunken)] accent-[var(--component-accent)] ${FOCUS}`}
        />
        <span className="font-mono text-[11px] text-[var(--text-secondary)]">23</span>
      </label>
    </div>
  );
}
