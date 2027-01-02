import React from 'react';
import RbTextPressure from './RbTextPressure';

export default function RbTextPressureShowcase() {
  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-4 px-4">
      <div className="flex min-h-[164px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
        <RbTextPressure text="WHISKERS" className="text-[44px] leading-none" />
      </div>
      <p className="text-[12px] text-[var(--text-secondary)]">
        Move your pointer across the letters to compress and stretch them.
      </p>
    </div>
  );
}
