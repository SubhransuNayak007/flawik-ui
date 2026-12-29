import React, { useState } from 'react';
import UndoButton from './UndoButton';

export default function UndoButtonShowcase() {
  const [restored, setRestored] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4">
      <UndoButton onUndo={() => setRestored((n) => n + 1)} />
      {restored > 0 && (
        <p className="text-[12px] text-[var(--text-subtle)]">Restored {restored}×</p>
      )}
    </div>
  );
}
