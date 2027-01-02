import React, { useState } from "react";
import { Bell } from "lucide-react";
import HeroUiBadge from "./HeroUiBadge";

export default function HeroUiBadgeShowcase() {
  const [count, setCount] = useState(3);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-5">
        <div className="flex items-center gap-6">
          <HeroUiBadge.Anchor>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]">
              <Bell className="h-5 w-5" aria-hidden="true" />
            </span>
            <HeroUiBadge color="accent" size="md">
              {count}
            </HeroUiBadge>
          </HeroUiBadge.Anchor>

          <HeroUiBadge.Anchor>
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--sunken)] text-sm font-semibold text-[var(--text-primary)]">
              MT
            </span>
            <HeroUiBadge color="default" variant="secondary" size="sm" placement="bottom-right">
              New
            </HeroUiBadge>
          </HeroUiBadge.Anchor>
        </div>

        <button
          type="button"
          onClick={() => setCount((c) => (c >= 9 ? 1 : c + 1))}
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          Increment count
        </button>
      </div>
    </div>
  );
}
