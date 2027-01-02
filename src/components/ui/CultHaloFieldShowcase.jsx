import React, { useState } from 'react';
import CultHaloField from './CultHaloField';
import CultHaloInput from './CultHaloInput';

export default function CultHaloFieldShowcase() {
  const [val, setVal] = useState('Moon Cat');

  return (
    <div className="flex items-center justify-center p-6">
      <CultHaloField
        label="Library Entry"
        helper="Short title for the specimen card."
        error={val.trim().length === 0 ? 'Title is required.' : ''}
      >
        <CultHaloInput value={val} onChange={(e) => setVal(e.target.value)} />
      </CultHaloField>
    </div>
  );
}
