import React, { useState } from "react";
import HeroUiListBox from "./HeroUiListBox";
import HeroUiListBoxItem from "./HeroUiListBoxItem";

export default function HeroUiListBoxItemShowcase() {
  const [selected, setSelected] = useState(new Set(["biscuit"]));

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-xs">
        <HeroUiListBox
          aria-label="Selectable cat items"
          selectionMode="single"
          selectedKeys={selected}
          onSelectionChange={setSelected}
        >
          <HeroUiListBoxItem id="biscuit" textValue="Biscuit">
            <span>Biscuit</span>
            <HeroUiListBoxItem.Indicator />
          </HeroUiListBoxItem>
          <HeroUiListBoxItem id="nori" textValue="Nori">
            <span>Nori</span>
            <HeroUiListBoxItem.Indicator />
          </HeroUiListBoxItem>
          <HeroUiListBoxItem id="pepper" textValue="Pepper" isDisabled>
            <span>Pepper (napping)</span>
            <HeroUiListBoxItem.Indicator />
          </HeroUiListBoxItem>
        </HeroUiListBox>
      </div>
    </div>
  );
}
