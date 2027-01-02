import React from 'react';
import MagneticLinesField from './MagneticLinesField';

export default function MagneticLinesFieldShowcase() {
  return (
    <div className="flex w-full justify-center px-4 py-4">
      <MagneticLinesField rows={7} cols={13} />
    </div>
  );
}
