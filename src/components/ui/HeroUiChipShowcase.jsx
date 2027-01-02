import React from "react";
import HeroUiChip from "./HeroUiChip";

export default function HeroUiChipShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <HeroUiChip variant="primary">Tabby</HeroUiChip>
        <HeroUiChip variant="soft" color="accent">
          Tuxedo
        </HeroUiChip>
        <HeroUiChip variant="secondary">Calico</HeroUiChip>
        <HeroUiChip variant="tertiary">Ginger</HeroUiChip>
      </div>
    </div>
  );
}
