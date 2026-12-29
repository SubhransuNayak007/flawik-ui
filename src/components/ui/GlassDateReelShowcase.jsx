import React, { useState } from 'react';
import GlassDateReel from './GlassDateReel';

export default function GlassDateReelShowcase() {
  const [date, setDate] = useState({ month: 'Dec', day: 30, year: 2026 });

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-4">
      <GlassDateReel {...date} onChange={setDate} />
      <p className="text-[12.5px] text-[var(--text-subtle)]">
        Next vet visit: <span className="font-semibold text-[var(--text-primary)]">{date.month} {date.day}, {date.year}</span>
      </p>
    </div>
  );
}
