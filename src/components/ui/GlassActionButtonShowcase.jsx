import React from 'react';
import GlassActionButton from './GlassActionButton';

export default function GlassActionButtonShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <GlassActionButton
        label="Publish cat notes"
        loadingLabel="Saving…"
        doneLabel="Published"
      />
    </div>
  );
}
