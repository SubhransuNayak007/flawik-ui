import React from 'react';
import KokonutAiLoading from './KokonutAiLoading';

export default function KokonutAiLoadingShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-4">
      <KokonutAiLoading collapseWhenDone={false} />
    </div>
  );
}
