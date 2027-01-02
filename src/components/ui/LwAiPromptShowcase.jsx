import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { AiInput } from './LwAiPrompt';

export default function LwAiPromptShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <AiInput />
      </div>
    </ErrorBoundary>
  );
}
