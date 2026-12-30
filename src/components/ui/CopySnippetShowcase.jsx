import React from 'react';
import CopySnippet from './CopySnippet';

export default function CopySnippetShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <CopySnippet command="npm run registry" />
    </div>
  );
}
