import React, { useState } from "react";
import HeroUiTag from "./HeroUiTag";

export default function HeroUiTagShowcase() {
  const [selected, setSelected] = useState(true);
  const [visible, setVisible] = useState(true);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-wrap items-center gap-2">
        <HeroUiTag isSelected={selected} onClick={() => setSelected((v) => !v)}>
          Mittens
        </HeroUiTag>
        <HeroUiTag variant="surface">Typography</HeroUiTag>
        {visible ? (
          <HeroUiTag allowsRemoving onRemove={() => setVisible(false)}>
            Nap log
          </HeroUiTag>
        ) : (
          <button
            type="button"
            onClick={() => setVisible(true)}
            className="text-xs font-semibold text-[var(--component-accent,#007AFF)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            Restore tag
          </button>
        )}
      </div>
    </div>
  );
}
