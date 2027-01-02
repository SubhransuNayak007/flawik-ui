import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { SlideToConfirm as Comp } from './LwSlideToConfirm';

export default function LwSlideToConfirmShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp onConfirm={() => {}} />
      </div>
    </ErrorBoundary>
  );
}
