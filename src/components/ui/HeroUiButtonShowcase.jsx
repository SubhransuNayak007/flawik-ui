import React, { useState } from "react";
import { Plus } from "lucide-react";
import HeroUiButton from "./HeroUiButton";

const VARIANTS = ["primary", "secondary", "tertiary", "outline", "ghost", "danger"];

export default function HeroUiButtonShowcase() {
  const [clicks, setClicks] = useState(0);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {VARIANTS.map((v) => (
            <HeroUiButton key={v} variant={v} onPress={() => setClicks((c) => c + 1)}>
              {v}
            </HeroUiButton>
          ))}
          <HeroUiButton
            variant="secondary"
            isIconOnly
            aria-label="Add cat"
            onPress={() => setClicks((c) => c + 1)}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </HeroUiButton>
        </div>
        <span className="text-xs text-[var(--text-subtle)]">Presses: {clicks}</span>
      </div>
    </div>
  );
}
