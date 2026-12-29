import React from 'react';
import CardFlip from './CardFlip';

export default function CardFlipShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <CardFlip
        front={
          <>
            <span className="text-[12px] font-semibold text-[var(--component-accent,#007aff)]">Front</span>
            <div>
              <h3 className="text-[20px] font-semibold text-[var(--text-primary)]">Miso profile</h3>
              <p className="mt-1 text-[13px] text-[var(--text-secondary)]">Click to flip card</p>
            </div>
          </>
        }
        back={
          <>
            <span className="text-[12px] font-semibold text-white/80">Back</span>
            <div>
              <h3 className="text-[20px] font-semibold">Likes salmon</h3>
              <p className="mt-1 text-[13px] text-white/85">Dislikes vacuum cleaners.</p>
            </div>
          </>
        }
      />
    </div>
  );
}
