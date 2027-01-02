import React from 'react';
import RbElasticMesh from './RbElasticMesh';

export default function RbElasticMeshShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="relative h-64 w-full max-w-[440px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0A0A0A]">
        <RbElasticMesh text="Purr" color="#007AFF" material="balloon" inflate={1.05} />
        <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-[11px] font-medium text-neutral-400">
          Hover to indent · drag to stretch · click to poke
        </p>
      </div>
    </div>
  );
}
