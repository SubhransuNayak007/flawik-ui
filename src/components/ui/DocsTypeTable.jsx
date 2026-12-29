import React from 'react';

/**
 * DocsTypeTable — clean API prop reference table modeled on Fumadocs TypeTable.
 * Adapted from fuma-nama/fumadocs (MIT).
 */
export default function DocsTypeTable({ rows = [], className = '' }) {
  return (
    <div className={`w-full max-w-[520px] overflow-x-auto rounded-[20px] border border-[var(--border)] bg-[var(--surface)] ${className}`}>
      <table className="w-full border-collapse text-left text-[12.5px]">
        <thead>
          <tr className="border-b border-[var(--border)] text-[var(--text-secondary)]">
            <th className="px-4 py-2.5 font-semibold">Prop</th>
            <th className="px-4 py-2.5 font-semibold">Type</th>
            <th className="px-4 py-2.5 font-semibold">Default</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border)]">
          {rows.map((r) => (
            <tr key={r.name}>
              <td className="px-4 py-2.5 font-mono font-semibold text-[var(--component-accent,#007aff)]">{r.name}</td>
              <td className="px-4 py-2.5 font-mono text-[var(--text-primary)]">{r.type}</td>
              <td className="px-4 py-2.5 font-mono text-[var(--text-subtle)]">{r.defaultVal}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
