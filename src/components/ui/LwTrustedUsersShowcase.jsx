import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { TrustedUsers as Comp } from './LwTrustedUsers';

export default function LwTrustedUsersShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}
