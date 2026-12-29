import React from 'react';
import CustomCursor from './CustomCursor';

export default function CustomCursorShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <CustomCursor label="Miso" className="flex h-48 w-full max-w-[340px] flex-col items-center justify-center gap-1 p-6 text-center">
        <p className="text-[15px] font-semibold text-[var(--text-primary)]">Hover inside this card</p>
        <p className="text-[13px] text-[var(--text-secondary)]">Spring-tracked badge follows the pointer</p>
      </CustomCursor>
    </div>
  );
}
