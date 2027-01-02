import React, { useState } from "react";
import HeroUiMenu from "./HeroUiMenu";
import HeroUiMenuItem from "./HeroUiMenuItem";

export default function HeroUiMenuShowcase() {
  const [lastAction, setLastAction] = useState("Choose an action");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-xs space-y-2.5">
        <HeroUiMenu
          aria-label="Cat library actions"
          onAction={(key) => setLastAction(`Selected: ${key}`)}
        >
          <HeroUiMenuItem id="new-card" textValue="Add cat profile">
            <span>Add cat profile</span>
          </HeroUiMenuItem>
          <HeroUiMenuItem id="copy-token" textValue="Copy token snippet">
            <span>Copy token snippet</span>
          </HeroUiMenuItem>
          <HeroUiMenuItem id="export" textValue="Export reading list" hasSubmenu>
            <span>Export reading list</span>
            <HeroUiMenuItem.SubmenuIndicator />
          </HeroUiMenuItem>
          <div className="my-1 border-t border-[var(--border)]" />
          <HeroUiMenuItem id="archive" variant="danger" textValue="Archive note">
            <span>Archive note</span>
          </HeroUiMenuItem>
        </HeroUiMenu>
        <p className="text-xs text-[var(--text-subtle)]">{lastAction}</p>
      </div>
    </div>
  );
}
