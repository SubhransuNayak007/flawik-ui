import React, { useState } from "react";
import HeroUiBreadcrumbs from "./HeroUiBreadcrumbs";

const TRAIL = ["Library", "Components", "Cats", "Mittens"];

export default function HeroUiBreadcrumbsShowcase() {
  const [depth, setDepth] = useState(TRAIL.length);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-4">
        <HeroUiBreadcrumbs>
          {TRAIL.slice(0, depth).map((label, i) => (
            <HeroUiBreadcrumbs.Item
              key={label}
              href={`#${label.toLowerCase()}`}
              isCurrent={i === depth - 1}
              onClick={(e) => {
                e.preventDefault();
                setDepth(i + 1);
              }}
            >
              {label}
            </HeroUiBreadcrumbs.Item>
          ))}
        </HeroUiBreadcrumbs>

        {depth < TRAIL.length && (
          <button
            type="button"
            onClick={() => setDepth(TRAIL.length)}
            className="text-xs font-semibold text-[var(--component-accent,#007AFF)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] rounded"
          >
            Reset trail
          </button>
        )}
      </div>
    </div>
  );
}
