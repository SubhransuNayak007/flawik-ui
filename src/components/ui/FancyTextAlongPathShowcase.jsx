import React, { useState } from 'react';
import FancyTextAlongPath from './FancyTextAlongPath';

const PATH = 'M 16 78 C 90 12, 230 138, 304 62';

export default function FancyTextAlongPathShowcase() {
  const [showPath, setShowPath] = useState(true);

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-4 px-4">
      <div className="flex h-[180px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-4">
        <FancyTextAlongPath
          path={PATH}
          viewBox="0 0 320 120"
          showPath={showPath}
          duration={7}
          text="MOON CAT ARCHIVE • FLAWiK LIBRARY • "
          svgClassName="h-full w-full text-[var(--text-primary)]"
          textClassName="text-[13px] font-semibold tracking-[0.06em]"
        />
      </div>

      <button
        type="button"
        onClick={() => setShowPath((s) => !s)}
        className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        {showPath ? 'Hide guide path' : 'Show guide path'}
      </button>
    </div>
  );
}
