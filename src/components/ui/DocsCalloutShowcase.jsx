import React from 'react';
import DocsCallout from './DocsCallout';

export default function DocsCalloutShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <DocsCallout title="Reduced motion built in">
        Every Flawik component respects system reduced-motion preferences out of the box without extra configuration.
      </DocsCallout>
    </div>
  );
}
