import React, { useState } from 'react';
import CultHaloButton from './CultHaloButton';

export default function CultHaloButtonShowcase() {
  const [loading, setLoading] = useState(false);

  const trigger = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1200);
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6">
      <CultHaloButton isLoading={loading} onClick={trigger}>
        Save Specimen
      </CultHaloButton>
      <CultHaloButton variant="neutral" onClick={trigger}>
        Secondary Action
      </CultHaloButton>
    </div>
  );
}
