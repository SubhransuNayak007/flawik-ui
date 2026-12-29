import React, { useState } from 'react';
import GlassAlert from './GlassAlert';
import GlassButton from './GlassButton';

export default function GlassAlertShowcase() {
  const [hidden, setHidden] = useState(false);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4">
      {hidden ? (
        <GlassButton variant="glass" size="sm" onClick={() => setHidden(false)}>
          Show alerts
        </GlassButton>
      ) : (
        <>
          <GlassAlert
            variant="info"
            title="Sunbeam forecast"
            description="East windowsill clears around 11:30 for afternoon naps."
            onClose={() => setHidden(true)}
          />
          <GlassAlert
            variant="success"
            title="Treats stocked"
            description="Freeze-dried salmon jar refilled on shelf two."
          />
        </>
      )}
    </div>
  );
}
