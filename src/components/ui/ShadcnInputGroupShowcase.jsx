import * as React from "react";
import { SearchIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupButton,
} from "./ShadcnInputGroup";

export default function ShadcnInputGroupShowcase() {
  const [query, setQuery] = React.useState("");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-2">
        <InputGroup>
          <InputGroupAddon align="inline-start">
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search library components..."
            aria-label="Search library components"
          />
          {query && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton onClick={() => setQuery("")}>Clear</InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>
        <p className="text-xs text-[var(--text-subtle,#737373)]">
          {query ? `Filtering by "${query}"` : "Try typing dialog, drawer, or cat."}
        </p>
      </div>
    </div>
  );
}
