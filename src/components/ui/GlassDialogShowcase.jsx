import React, { useState } from 'react';
import GlassButton from './GlassButton';
import GlassDialog from './GlassDialog';

export default function GlassDialogShowcase() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <GlassButton variant="accent" onClick={() => setOpen(true)}>
        Open glass dialog
      </GlassButton>
      <GlassDialog
        open={open}
        onClose={() => setOpen(false)}
        title="Adopt a quiet shelf"
        description="Reserve the sunlit corner beside the library window for Miso’s afternoon nap."
      >
        <div className="flex justify-end gap-2">
          <GlassButton variant="subtle" size="sm" onClick={() => setOpen(false)}>
            Cancel
          </GlassButton>
          <GlassButton variant="accent" size="sm" onClick={() => setOpen(false)}>
            Reserve spot
          </GlassButton>
        </div>
      </GlassDialog>
    </div>
  );
}
