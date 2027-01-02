import React from 'react';
import RbCursorGrid from './RbCursorGrid';

export default function RbCursorGridShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="relative h-64 w-full max-w-[480px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        <RbCursorGrid color="#007AFF" gridColor="#737373" cellSize={40} gridOpacity={0.22}>
          <div className="pointer-events-none flex h-full w-full flex-col items-center justify-center text-center">
            <p className="text-sm font-semibold text-[var(--text-primary)]">Move or click on the grid</p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">WebGL2 reactive cells with pulse rings</p>
          </div>
        </RbCursorGrid>
      </div>
    </div>
  );
}
