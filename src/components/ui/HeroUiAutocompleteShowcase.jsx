import React, { useState } from "react";
import HeroUiAutocomplete from "./HeroUiAutocomplete";

const CATS = [
  { id: "mittens", name: "Mittens (Tabby)" },
  { id: "whiskers", name: "Whiskers (Tuxedo)" },
  { id: "biscuit", name: "Biscuit (Ginger)" },
  { id: "mochi", name: "Mochi (Calico)" },
  { id: "pebble", name: "Pebble (Grey)" },
];

export default function HeroUiAutocompleteShowcase() {
  const [selected, setSelected] = useState("mittens");
  const selectedLabel = CATS.find((c) => c.id === selected)?.name ?? "";

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="space-y-2">
        <label className="block text-xs font-semibold text-[var(--text-secondary)]">
          Resident library cat
        </label>
        <HeroUiAutocomplete
          selectedKey={selected}
          selectedLabel={selectedLabel}
          onSelectionChange={setSelected}
        >
          <HeroUiAutocomplete.Trigger>
            <HeroUiAutocomplete.Value placeholder="Choose a cat" />
            <div className="flex items-center gap-1">
              <HeroUiAutocomplete.ClearButton />
              <HeroUiAutocomplete.Indicator />
            </div>
          </HeroUiAutocomplete.Trigger>

          <HeroUiAutocomplete.Popover>
            <HeroUiAutocomplete.Filter>
              {(query) => {
                const filtered = CATS.filter((c) =>
                  c.name.toLowerCase().includes(query.toLowerCase())
                );
                return (
                  <HeroUiAutocomplete.List>
                    {filtered.length === 0 ? (
                      <li className="px-2.5 py-2 text-xs text-[var(--text-subtle)]">
                        No matching cat
                      </li>
                    ) : (
                      filtered.map((c) => (
                        <HeroUiAutocomplete.Item key={c.id} id={c.id} label={c.name}>
                          {c.name}
                        </HeroUiAutocomplete.Item>
                      ))
                    )}
                  </HeroUiAutocomplete.List>
                );
              }}
            </HeroUiAutocomplete.Filter>
          </HeroUiAutocomplete.Popover>
        </HeroUiAutocomplete>
      </div>
    </div>
  );
}
