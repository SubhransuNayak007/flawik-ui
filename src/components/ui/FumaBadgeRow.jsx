import React from 'react';

/**
 * FumaBadgeRow — crisp inline documentation badge strip (version, license, runtime).
 * Adapted from fuma-nama/fumadocs (MIT).
 */
export default function FumaBadgeRow() {
  const badges = [
    { label: 'v5.0', accent: true },
    { label: 'MIT', accent: false },
    { label: 'React 19', accent: false },
    { label: 'Tailwind v4', accent: false },
  ];
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {badges.map((b) => (
        <span
          key={b.label}
          className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold ${
            b.accent
              ? 'border-[var(--component-accent)] bg-[var(--component-accent)]/12 text-[var(--component-accent)]'
              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]'
          }`}
        >
          {b.label}
        </span>
      ))}
    </div>
  );
}
