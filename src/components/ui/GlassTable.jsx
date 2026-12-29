import React from 'react';

/**
 * GlassTable — frosted liquid glass data table with crisp hairline row
 * dividers and hover row elevation.
 * Adapted from liquefy-ui (MIT).
 */
export default function GlassTable({ columns = [], rows = [], className = '' }) {
  return (
    <div
      className={`w-full max-w-[520px] overflow-x-auto rounded-[24px] border border-[var(--border-strong)] bg-[var(--surface)]/78 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_16px_38px_-18px_rgba(0,0,0,0.4)] ${className}`}
    >
      <table className="w-full border-collapse text-left text-[13px]">
        <thead>
          <tr className="border-b border-[var(--border)]">
            {columns.map((col) => (
              <th key={col.key} className="px-4 py-3 font-semibold text-[var(--text-secondary)]">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border)]">
          {rows.map((row, idx) => (
            <tr key={row.id || idx} className="transition-colors hover:bg-[var(--elevated)]/60">
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3 text-[var(--text-primary)]">
                  {row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
