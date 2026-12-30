import React from 'react';
import CodeComparison from './CodeComparison';

const BEFORE = `transition: all 0.2s;\nwidth: 100%;`;
const AFTER = `transition: transform 0.2s;\ntransform: scaleX(1);`;

export default function CodeComparisonShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <CodeComparison beforeCode={BEFORE} afterCode={AFTER} className="max-w-[380px]" />
    </div>
  );
}
