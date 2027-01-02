import React, { useState } from "react";
import HeroUiLabel from "./HeroUiLabel";

export default function HeroUiLabelShowcase() {
  const [name, setName] = useState("Mochi");
  const [isDisabled, setIsDisabled] = useState(false);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-5">
        <div className="flex items-center justify-between">
          <span className="text-xs text-[var(--text-subtle)]">Label states</span>
          <button
            type="button"
            onClick={() => setIsDisabled((v) => !v)}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            {isDisabled ? "Enable" : "Disable"}
          </button>
        </div>

        <div className="space-y-1.5">
          <HeroUiLabel htmlFor="cat-name-input" isRequired isDisabled={isDisabled}>
            Cat name
          </HeroUiLabel>
          <input
            id="cat-name-input"
            type="text"
            value={name}
            disabled={isDisabled}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter a cat name"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-45"
          />
        </div>

        <div className="space-y-1.5">
          <HeroUiLabel htmlFor="cat-note-invalid" isInvalid>
            Library note (required before saving)
          </HeroUiLabel>
          <input
            id="cat-note-invalid"
            type="text"
            defaultValue=""
            placeholder="Describe this feline friend"
            className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          />
        </div>
      </div>
    </div>
  );
}
