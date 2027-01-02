import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwMorphingNavigation';

export default function LwMorphingNavigationShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp links={[{ id: "1", label: "Home", href: "#lw" }, { id: "2", label: "Catalog", href: "#lw" }, { id: "3", label: "Icons", href: "#lw" }]} text="Flawik UI" />
      </div>
    </ErrorBoundary>
  );
}
