import React, { useState } from "react";
import HeroUiListBox from "./HeroUiListBox";
import HeroUiListBoxItem from "./HeroUiListBoxItem";
import HeroUiListBoxSection from "./HeroUiListBoxSection";

export default function HeroUiListBoxSectionShowcase() {
  const [selected, setSelected] = useState(new Set(["components"]));

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-xs">
        <HeroUiListBox
          aria-label="Grouped sections"
          selectionMode="single"
          selectedKeys={selected}
          onSelectionChange={setSelected}
        >
          <HeroUiListBoxSection title="Flawik library">
            <HeroUiListBoxItem id="components" textValue="Components">
              <span>Components</span>
              <HeroUiListBoxItem.Indicator />
            </HeroUiListBoxItem>
            <HeroUiListBoxItem id="tokens" textValue="Design tokens">
              <span>Design tokens</span>
              <HeroUiListBoxItem.Indicator />
            </HeroUiListBoxItem>
          </HeroUiListBoxSection>

          <div className="my-1 border-t border-[var(--border)]" />

          <HeroUiListBoxSection title="Resident cats">
            <HeroUiListBoxItem id="mochi" textValue="Mochi">
              <span>Mochi</span>
              <HeroUiListBoxItem.Indicator />
            </HeroUiListBoxItem>
            <HeroUiListBoxItem id="sesame" textValue="Sesame">
              <span>Sesame</span>
              <HeroUiListBoxItem.Indicator />
            </HeroUiListBoxItem>
          </HeroUiListBoxSection>
        </HeroUiListBox>
      </div>
    </div>
  );
}
