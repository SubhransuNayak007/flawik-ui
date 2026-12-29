import React, { useState } from 'react';
import GlassPagination from './GlassPagination';

export default function GlassPaginationShowcase() {
  const [page, setPage] = useState(2);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-4">
      <GlassPagination page={page} total={5} onChange={setPage} />
      <p className="text-[12.5px] text-[var(--text-subtle)]">
        Showing shelf page <span className="font-semibold text-[var(--text-primary)]">{page}</span> of 5
      </p>
    </div>
  );
}
