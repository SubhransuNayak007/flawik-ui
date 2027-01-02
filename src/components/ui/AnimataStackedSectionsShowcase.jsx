import React from 'react';
import AnimataStackedSections from './AnimataStackedSections';

const CARDS = [
  { id: '01', title: 'East Sill', note: 'Morning sunbeams from 08:15 to 11:30. Miso sleeps here.' },
  { id: '02', title: 'Catalog Desk', note: 'Folio index cards and quiet reading lamps.' },
  { id: '03', title: 'Archive Alcove', note: 'Cool slate shelves reserved for evening naps.' },
];

export default function AnimataStackedSectionsShowcase() {
  return (
    <div className="h-[360px] w-full max-w-md overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--sunken)] p-4">
      <AnimataStackedSections stackOffset={28} scrollRunway="120px">
        {CARDS.map((c) => (
          <div
            key={c.id}
            className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-md"
          >
            <span className="font-mono text-xs font-semibold text-[var(--component-accent)]">
              {c.id}
            </span>
            <h3 className="mt-2 text-lg font-semibold text-[var(--text-primary)]">{c.title}</h3>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{c.note}</p>
          </div>
        ))}
      </AnimataStackedSections>
    </div>
  );
}
