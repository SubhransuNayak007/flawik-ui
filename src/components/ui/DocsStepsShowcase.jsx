import React from 'react';
import DocsSteps from './DocsSteps';

const STEPS = [
  { title: 'Pick a component', body: 'Browse live demos on the Flawik stage.' },
  { title: 'Copy the source', body: 'Own the clean React file with zero lock-in.' },
  { title: 'Drop it into your app', body: 'Tokens adapt automatically to light and dark mode.' },
];

export default function DocsStepsShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <DocsSteps steps={STEPS} />
    </div>
  );
}
