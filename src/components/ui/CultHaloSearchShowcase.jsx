import React, { useState } from 'react';
import CultHaloSearch from './CultHaloSearch';

export default function CultHaloSearchShowcase() {
  const [query, setQuery] = useState('Moon cat');

  return (
    <div className="flex flex-col items-center justify-center gap-3 p-6">
      <CultHaloSearch value={query} onChange={setQuery} />
      <p className="text-[12px] text-[var(--text-secondary)]">
        {query ? `Filtering by "${query}"` : 'Type to filter library entries'}
      </p>
    </div>
  );
}
