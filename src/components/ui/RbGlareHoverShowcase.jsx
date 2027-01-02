import React from 'react';
import RbGlareHover from './RbGlareHover';

export default function RbGlareHoverShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <RbGlareHover
        width="300px"
        height="180px"
        glareColor="var(--component-accent, #007AFF)"
        glareOpacity={0.35}
        glareAngle={-40}
        glareSize={36}
        variant="twin"
        className="cursor-pointer select-none px-6 text-center"
      >
        <div className="flex flex-col items-center gap-1.5">
          <span className="text-sm font-semibold text-[var(--text-primary)]">Flawik Specular Card</span>
          <span className="text-xs text-[var(--text-secondary)]">Hover across to sweep the glare band</span>
        </div>
      </RbGlareHover>
    </div>
  );
}
