import React from 'react';
import CossPagination from './CossPagination';

export default function CossPaginationShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <CossPagination totalPages={8} defaultPage={2} />
    </div>
  );
}
