import React, { useState } from "react";
import HeroUiAvatar from "./HeroUiAvatar";
import HeroUiAvatarGroup from "./HeroUiAvatarGroup";

const CATS = ["MT", "WK", "BC", "MC", "PB", "OL"];

export default function HeroUiAvatarGroupShowcase() {
  const [max, setMax] = useState(4);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-4">
        <HeroUiAvatarGroup max={max} size="md">
          {CATS.map((initials, i) => (
            <HeroUiAvatar key={initials} color={i === 1 ? "accent" : "default"}>
              <HeroUiAvatar.Fallback>{initials}</HeroUiAvatar.Fallback>
            </HeroUiAvatar>
          ))}
        </HeroUiAvatarGroup>

        <div className="flex items-center gap-2">
          <span className="text-xs text-[var(--text-subtle)]">Max visible</span>
          {[3, 4, 6].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setMax(n)}
              className={`rounded-lg border px-2 py-0.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                max === n
                  ? "border-[var(--component-accent-fill,#0071EB)] bg-[var(--component-accent-fill,#0071EB)] text-[var(--text-inverse)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
