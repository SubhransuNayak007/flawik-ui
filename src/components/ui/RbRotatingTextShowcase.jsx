import React from 'react';
import RbRotatingText from './RbRotatingText';

export default function RbRotatingTextShowcase() {
  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-4 px-4">
      <div className="flex min-h-[140px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
        <RbRotatingText className="text-[22px]" />
      </div>
    </div>
  );
}
