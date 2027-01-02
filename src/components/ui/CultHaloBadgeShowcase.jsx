import React from 'react';
import CultHaloBadge from './CultHaloBadge';

export default function CultHaloBadgeShowcase() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6">
      <CultHaloBadge variant="accent">Active Specimen</CultHaloBadge>
      <CultHaloBadge variant="neutral">Archived</CultHaloBadge>
    </div>
  );
}
