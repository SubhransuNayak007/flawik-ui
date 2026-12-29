import React, { useState } from 'react';
import GlassBreadcrumbs from './GlassBreadcrumbs';

const PATH = ['Library', 'Cats', 'Shorthair', 'Miso'];

export default function GlassBreadcrumbsShowcase() {
  const [depth, setDepth] = useState(3);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-4">
      <GlassBreadcrumbs items={PATH.slice(0, depth + 1)} activeIndex={depth} onSelect={setDepth} />
      {depth < PATH.length - 1 && (
        <button
          type="button"
          onClick={() => setDepth(PATH.length - 1)}
          className="cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[12px] font-semibold text-[var(--text-primary)] hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          Restore full path
        </button>
      )}
    </div>
  );
}
