import React from 'react';
import ExpandableCard from './ExpandableCard';

export default function ExpandableCardShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-[330px]">
        <ExpandableCard
          title="Miso the Tabby"
          subtitle="East windowsill resident"
          details="Prefers folded merino blankets, checks sparrow traffic twice daily, and approves salmon treats promptly at 4 PM."
        />
      </div>
    </div>
  );
}
