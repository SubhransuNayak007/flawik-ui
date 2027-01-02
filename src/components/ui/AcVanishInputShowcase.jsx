import React, { useState } from 'react';
import AcVanishInput from './AcVanishInput';

export default function AcVanishInputShowcase() {
  const [lastQuery, setLastQuery] = useState('');

  return (
    <div className="flex min-h-[200px] w-full flex-col items-center justify-center gap-3 p-6">
      <AcVanishInput onSubmit={(q) => setLastQuery(q)} />
      <p className="text-[11px] text-[var(--text-subtle)]">
        {lastQuery ? `Scattered query: "${lastQuery}"` : 'Type anything and press Enter to scatter pixels'}
      </p>
    </div>
  );
}
