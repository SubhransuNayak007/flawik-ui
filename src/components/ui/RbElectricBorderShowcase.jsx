import React from 'react';
import RbElectricBorder from './RbElectricBorder';

export default function RbElectricBorderShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <RbElectricBorder color="#007AFF" borderRadius={16} className="w-full max-w-[320px]">
        <div className="rounded-[16px] border border-[var(--border)] bg-[#0A0A0A] px-6 py-8 text-center">
          <p className="text-sm font-semibold text-white">Electric Border</p>
          <p className="mt-1 text-xs text-neutral-400">Move pointer near edge or click for a surge</p>
        </div>
      </RbElectricBorder>
    </div>
  );
}
