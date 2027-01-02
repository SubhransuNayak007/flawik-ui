import React, { useState } from "react";
import HeroUiMenu from "./HeroUiMenu";
import HeroUiMenuItem from "./HeroUiMenuItem";

export default function HeroUiMenuItemShowcase() {
  const [selected, setSelected] = useState(new Set(["light"]));

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-xs">
        <HeroUiMenu
          aria-label="Theme preference"
          selectionMode="single"
          selectedKeys={selected}
          onSelectionChange={setSelected}
        >
          <HeroUiMenuItem id="light" textValue="Light paper">
            <span>Light paper</span>
            <HeroUiMenuItem.Indicator type="dot" />
          </HeroUiMenuItem>
          <HeroUiMenuItem id="dark" textValue="Dark ink">
            <span>Dark ink</span>
            <HeroUiMenuItem.Indicator type="dot" />
          </HeroUiMenuItem>
          <HeroUiMenuItem id="system" textValue="Match system">
            <span>Match system</span>
            <HeroUiMenuItem.Indicator type="dot" />
          </HeroUiMenuItem>
        </HeroUiMenu>
      </div>
    </div>
  );
}
