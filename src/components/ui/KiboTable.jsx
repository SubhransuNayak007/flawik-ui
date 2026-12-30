import React, { useState } from 'react';
import { ArrowUpDown } from 'lucide-react';

const DATA = [
  { name: 'Miso', spot: 'East sill', mins: 95 },
  { name: 'Nori', spot: 'Wool rug', mins: 60 },
  { name: 'Oat', spot: 'Sofa arm', mins: 112 },
];

/**
 * KiboTable — sortable monochrome data table ranking rows by numeric duration.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboTable() {
  const [desc, setDesc] = useState(true);
  const rows = [...DATA].sort((a, b) => (desc ? b.mins - a.mins : a.mins - b.mins));

  return (
    <div className="w-full max-w-[360px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      <table className="w-full text-left text-[12px]">
        <thead className="border-b border-[var(--border)] bg-[var(--sunken)] text-[var(--text-secondary)]">
          <tr>
            <th className="px-4 py-2.5 font-semibold">Cat</th>
            <th className="px-4 py-2.5 font-semibold">Spot</th>
            <th className="px-4 py-2.5 text-right font-semibold">
              <button type="button" onClick={() => setDesc((v) => !v)} className="inline-flex items-center gap-1 hover:text-[var(--component-accent)]">
                Mins <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
              </button>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border)]">
          {rows.map((r) => (
            <tr key={r.name}>
              <td className="px-4 py-2.5 font-semibold text-[var(--text-primary)]">{r.name}</td>
              <td className="px-4 py-2.5 text-[var(--text-secondary)]">{r.spot}</td>
              <td className="px-4 py-2.5 text-right font-mono tabular-nums text-[var(--component-accent)]">{r.mins}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
