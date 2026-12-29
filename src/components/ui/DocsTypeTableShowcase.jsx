import React from 'react';
import DocsTypeTable from './DocsTypeTable';

const ROWS = [
  { name: 'variant', type: "'glass' | 'accent'", defaultVal: "'glass'" },
  { name: 'size', type: "'sm' | 'md' | 'lg'", defaultVal: "'md'" },
  { name: 'disabled', type: 'boolean', defaultVal: 'false' },
];

export default function DocsTypeTableShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <DocsTypeTable rows={ROWS} />
    </div>
  );
}
