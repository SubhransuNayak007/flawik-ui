import React, { useState } from "react";
import HeroUiLabel from "./HeroUiLabel";
import HeroUiSearchField from "./HeroUiSearchField";

export default function HeroUiSearchFieldShowcase() {
  const [query, setQuery] = useState("tabby");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-xs space-y-2">
        <HeroUiLabel htmlFor="cat-search-input">Search library</HeroUiLabel>
        <HeroUiSearchField value={query} onChange={setQuery} fullWidth>
          <HeroUiSearchField.Group>
            <HeroUiSearchField.SearchIcon />
            <HeroUiSearchField.Input
              id="cat-search-input"
              placeholder="Search cats or components"
            />
            <HeroUiSearchField.ClearButton />
          </HeroUiSearchField.Group>
        </HeroUiSearchField>
        <p className="text-xs text-[var(--text-subtle)]">
          Query: {query || "(empty)"}
        </p>
      </div>
    </div>
  );
}
