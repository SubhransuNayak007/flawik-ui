import React from 'react';
import SmoothFieldPassport from './SmoothFieldPassport';

const STAMPS = [
  { label: 'Miso Desk', mark: 'MISO', details: 'Shelf inspection passed' },
  { label: 'Archive', mark: 'FLWK', details: 'Cataloged in Monochrome' },
  { label: 'Clover Gate', mark: 'CLVR', details: 'Midnight patrol log' },
];

const TICKET = {
  airline: 'Flawik Air',
  from: 'CAT',
  to: 'LIB',
  passenger: 'Miso',
  gate: 'B4',
  flight: 'FW 204',
  seat: '1A',
};

export function SmoothFieldPassportShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <SmoothFieldPassport stamps={STAMPS} ticket={TICKET} />
    </div>
  );
}

export default SmoothFieldPassportShowcase;
