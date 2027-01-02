import React, { useState } from 'react';

interface Member {
  initials: string;
  name: string;
  role: string;
}

const MEMBERS: Member[] = [
  { initials: 'MC', name: 'Mochi', role: 'Inspecting cards' },
  { initials: 'NR', name: 'Nori', role: 'Reviewing tokens' },
  { initials: 'BS', name: 'Biscuit', role: 'Reading changelog' },
  { initials: 'PP', name: 'Pepper', role: 'Testing focus rings' },
  { initials: 'YZ', name: 'Yuzu', role: 'Checking dark mode' },
];

export default function PresenceAvatarStack() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);

  const visible = MEMBERS.slice(0, 4);
  const overflow = MEMBERS.length - visible.length;
  const focused = MEMBERS.find((m) => m.name === hovered);

  return (
    <div className="relative flex flex-col items-center gap-3">
      <div
        onMouseLeave={() => setHovered(null)}
        className="flex items-center -space-x-2.5"
      >
        {visible.map((m) => {
          const active = hovered === m.name;
          return (
            <button
              key={m.name}
              type="button"
              onMouseEnter={() => setHovered(m.name)}
              onFocus={() => setHovered(m.name)}
              onBlur={() => setHovered(null)}
              aria-label={`${m.name}, ${m.role}`}
              className={`relative flex h-11 w-11 items-center justify-center rounded-full border-2 bg-[var(--surface)] text-[12px] font-semibold text-[var(--text-primary)] shadow-sm outline-none transition-transform focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                active
                  ? 'z-20 -translate-y-1.5 scale-105 border-[var(--component-accent,#007aff)]'
                  : 'z-10 border-[var(--surface)] ring-1 ring-[var(--border-strong)]'
              }`}
            >
              {m.initials}
            </button>
          );
        })}

        {overflow > 0 && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--surface)] bg-[var(--accent)] text-[12px] font-semibold text-[var(--accent-contrast)] shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            +{overflow}
          </button>
        )}
      </div>

      <p className="h-5 text-[12px] text-[var(--text-secondary)]" aria-live="polite">
        {focused ? (
          <span>
            <strong className="font-semibold text-[var(--text-primary)]">{focused.name}</strong> — {focused.role}
          </span>
        ) : (
          <span>{MEMBERS.length} readers on this page</span>
        )}
      </p>

      {expanded && (
        <div className="w-56 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-lg">
          {MEMBERS.map((m) => (
            <div key={m.name} className="flex items-center justify-between rounded-xl px-2.5 py-1.5 text-[12px]">
              <span className="font-semibold text-[var(--text-primary)]">{m.name}</span>
              <span className="text-[var(--text-subtle)]">{m.role}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
