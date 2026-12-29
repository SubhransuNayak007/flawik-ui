import React from 'react';
import ContributionGraph from './ContributionGraph';

export default function ContributionGraphShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <ContributionGraph weeks={16} />
    </div>
  );
}
