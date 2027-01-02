import React, { useState } from "react";
import HeroUiToast from "./HeroUiToast";

export default function HeroUiToastShowcase() {
  const [visible, setVisible] = useState(true);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex w-full max-w-sm flex-col items-center gap-4">
        {visible ? (
          <HeroUiToast
            variant="accent"
            title="Recipe bookmarked"
            description="Added to Mittens' reading shelf."
            duration={0}
            onClose={() => setVisible(false)}
          />
        ) : (
          <button
            type="button"
            onClick={() => setVisible(true)}
            className="rounded-xl bg-[var(--component-accent-fill,#0071EB)] px-4 py-2 text-sm font-semibold text-[var(--text-inverse)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            Show toast
          </button>
        )}
      </div>
    </div>
  );
}
