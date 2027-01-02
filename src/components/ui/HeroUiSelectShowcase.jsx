import React, { useState } from "react";
import HeroUiLabel from "./HeroUiLabel";
import HeroUiListBox from "./HeroUiListBox";
import HeroUiListBoxItem from "./HeroUiListBoxItem";
import HeroUiSelect from "./HeroUiSelect";

const CATS = [
  { id: "mochi", name: "Mochi" },
  { id: "nori", name: "Nori" },
  { id: "sesame", name: "Sesame" },
  { id: "biscuit", name: "Biscuit" },
];

export default function HeroUiSelectShowcase() {
  const [selectedKey, setSelectedKey] = useState("mochi");
  const activeCat = CATS.find((c) => c.id === selectedKey);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-xs space-y-2">
        <HeroUiLabel>Library companion</HeroUiLabel>
        <HeroUiSelect
          selectedKey={selectedKey}
          onSelectionChange={setSelectedKey}
          placeholder="Choose a cat"
          fullWidth
        >
          <HeroUiSelect.Trigger>
            <HeroUiSelect.Value>{activeCat?.name}</HeroUiSelect.Value>
            <HeroUiSelect.ClearButton />
            <HeroUiSelect.Indicator />
          </HeroUiSelect.Trigger>
          <HeroUiSelect.Popover>
            <HeroUiListBox
              aria-label="Library cats"
              selectionMode="single"
              selectedKeys={selectedKey ? new Set([selectedKey]) : new Set()}
              onSelectionChange={(keys) => {
                const first = Array.from(keys)[0] ?? null;
                setSelectedKey(first);
              }}
              className="border-0"
            >
              {CATS.map((cat) => (
                <HeroUiListBoxItem key={cat.id} id={cat.id} textValue={cat.name}>
                  <span>{cat.name}</span>
                  <HeroUiListBoxItem.Indicator />
                </HeroUiListBoxItem>
              ))}
            </HeroUiListBox>
          </HeroUiSelect.Popover>
        </HeroUiSelect>
      </div>
    </div>
  );
}
