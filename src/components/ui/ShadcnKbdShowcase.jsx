import * as React from "react";
import { Kbd, KbdGroup } from "./ShadcnKbd";

export default function ShadcnKbdShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-2 text-sm text-[var(--text-secondary,#525252)]">
          <span>Open library search</span>
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <span>+</span>
            <Kbd>K</Kbd>
          </KbdGroup>
        </div>
        <div className="flex items-center gap-2 text-sm text-[var(--text-secondary,#525252)]">
          <span>Copy component</span>
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <span>+</span>
            <Kbd>C</Kbd>
          </KbdGroup>
        </div>
      </div>
    </div>
  );
}
