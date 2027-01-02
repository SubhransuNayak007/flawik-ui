import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './Lw3dHoverGallery';

export default function Lw3dHoverGalleryShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp title="Miso on the sill" description="Sunlit perch beside the north shelf." />
      </div>
    </ErrorBoundary>
  );
}
