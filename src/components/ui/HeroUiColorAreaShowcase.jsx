import React, { useState } from "react";
import HeroUiColorArea from "./HeroUiColorArea";

export default function HeroUiColorAreaShowcase() {
  const [pos, setPos] = useState({ x: 0.72, y: 0.25 });

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3">
        <HeroUiColorArea value={pos} onChange={setPos} showDots>
          <HeroUiColorArea.Thumb />
        </HeroUiColorArea>
        <span className="font-mono text-xs text-[var(--text-subtle)]">
          x: {Math.round(pos.x * 100)}% / y: {Math.round((1 - pos.y) * 100)}%
        </span>
      </div>
    </div>
  );
}
