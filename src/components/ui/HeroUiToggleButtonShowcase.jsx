import React, { useState } from "react";
import { Bookmark, Volume2 } from "lucide-react";
import HeroUiToggleButton from "./HeroUiToggleButton";

export default function HeroUiToggleButtonShowcase() {
  const [saved, setSaved] = useState(true);
  const [purr, setPurr] = useState(false);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex items-center gap-3">
        <HeroUiToggleButton isSelected={saved} onChange={setSaved}>
          <Bookmark className="h-4 w-4" aria-hidden="true" />
          <span>{saved ? "Bookmarked" : "Bookmark"}</span>
        </HeroUiToggleButton>
        <HeroUiToggleButton
          isIconOnly
          isSelected={purr}
          onChange={setPurr}
          aria-label="Toggle purr sound"
        >
          <Volume2 className="h-4 w-4" aria-hidden="true" />
        </HeroUiToggleButton>
      </div>
    </div>
  );
}
