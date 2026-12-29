import React from 'react';
import QrCodeCard from './QrCodeCard';

export default function QrCodeCardShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <QrCodeCard seed="flawik-cat-library" label="flawik.ui/cats" />
    </div>
  );
}
