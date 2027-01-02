import React, { useState } from "react";
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";
import HeroUiToggleButton from "./HeroUiToggleButton";
import HeroUiToggleButtonGroup from "./HeroUiToggleButtonGroup";

export default function HeroUiToggleButtonGroupShowcase() {
  const [selected, setSelected] = useState(new Set(["left"]));

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HeroUiToggleButtonGroup
        selectionMode="single"
        selectedKeys={selected}
        onSelectionChange={setSelected}
        aria-label="Note alignment"
      >
        <HeroUiToggleButton id="left" isIconOnly aria-label="Align left" variant="ghost">
          <AlignLeft className="h-4 w-4" aria-hidden="true" />
        </HeroUiToggleButton>
        <HeroUiToggleButton id="center" isIconOnly aria-label="Align center" variant="ghost">
          <AlignCenter className="h-4 w-4" aria-hidden="true" />
        </HeroUiToggleButton>
        <HeroUiToggleButton id="right" isIconOnly aria-label="Align right" variant="ghost">
          <AlignRight className="h-4 w-4" aria-hidden="true" />
        </HeroUiToggleButton>
      </HeroUiToggleButtonGroup>
    </div>
  );
}
