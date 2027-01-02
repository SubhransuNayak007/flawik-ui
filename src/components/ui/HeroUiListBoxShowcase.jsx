import React, { useState } from "react";
import HeroUiListBox from "./HeroUiListBox";
import HeroUiListBoxItem from "./HeroUiListBoxItem";

const BREEDS = [
  { id: "british-shorthair", name: "British Shorthair", note: "Calm and fond of sunny shelves" },
  { id: "maine-coon", name: "Maine Coon", note: "Fluffy tail and gentle chirp" },
  { id: "siamese", name: "Siamese", note: "Vocal companion while coding" },
  { id: "ragdoll", name: "Ragdoll", note: "Prefers warm desk mats" },
];

export default function HeroUiListBoxShowcase() {
  const [selected, setSelected] = useState(new Set(["british-shorthair"]));

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-xs space-y-2.5">
        <HeroUiListBox
          aria-label="Library cats"
          selectionMode="multiple"
          selectedKeys={selected}
          onSelectionChange={setSelected}
        >
          {BREEDS.map((cat) => (
            <HeroUiListBoxItem key={cat.id} id={cat.id} textValue={cat.name}>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-[var(--text-primary)]">
                  {cat.name}
                </div>
                <div className="truncate text-xs text-[var(--text-subtle)]">{cat.note}</div>
              </div>
              <HeroUiListBoxItem.Indicator />
            </HeroUiListBoxItem>
          ))}
        </HeroUiListBox>
        <p className="text-xs text-[var(--text-subtle)]">
          Selected: {selected.size > 0 ? Array.from(selected).join(", ") : "None"}
        </p>
      </div>
    </div>
  );
}
