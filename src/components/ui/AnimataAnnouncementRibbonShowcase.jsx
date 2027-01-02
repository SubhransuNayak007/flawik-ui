import React from 'react';
import AnimataAnnouncementRibbon from './AnimataAnnouncementRibbon';

export default function AnimataAnnouncementRibbonShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-2xl overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
        <AnimataAnnouncementRibbon />
      </div>
    </div>
  );
}
