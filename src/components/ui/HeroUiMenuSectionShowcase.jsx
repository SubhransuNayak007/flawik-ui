import React, { useState } from "react";
import HeroUiMenu from "./HeroUiMenu";
import HeroUiMenuItem from "./HeroUiMenuItem";
import HeroUiMenuSection from "./HeroUiMenuSection";

export default function HeroUiMenuSectionShowcase() {
  const [selected, setSelected] = useState(new Set(["brushing"]));

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-xs">
        <HeroUiMenu
          aria-label="Cat care checklist"
          selectionMode="multiple"
          selectedKeys={selected}
          onSelectionChange={setSelected}
        >
          <HeroUiMenuSection title="Daily care">
            <HeroUiMenuItem id="brushing" textValue="Brush coat">
              <span>Brush coat</span>
              <HeroUiMenuItem.Indicator />
            </HeroUiMenuItem>
            <HeroUiMenuItem id="water" textValue="Refill water bowl">
              <span>Refill water bowl</span>
              <HeroUiMenuItem.Indicator />
            </HeroUiMenuItem>
          </HeroUiMenuSection>

          <div className="my-1 border-t border-[var(--border)]" />

          <HeroUiMenuSection title="Library tasks">
            <HeroUiMenuItem id="audit" textValue="Review component tokens">
              <span>Review component tokens</span>
              <HeroUiMenuItem.Indicator />
            </HeroUiMenuItem>
          </HeroUiMenuSection>
        </HeroUiMenu>
      </div>
    </div>
  );
}
