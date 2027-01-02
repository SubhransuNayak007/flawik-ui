import React from "react";
import HeroUiPopover from "./HeroUiPopover";

export default function HeroUiPopoverShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HeroUiPopover>
        <HeroUiPopover.Trigger>
          <span className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)]">
            Cat shelf details
          </span>
        </HeroUiPopover.Trigger>
        <HeroUiPopover.Content placement="bottom">
          <HeroUiPopover.Dialog>
            <HeroUiPopover.Heading>Window perch</HeroUiPopover.Heading>
            <p className="m-0 text-xs leading-relaxed text-[var(--text-secondary)]">
              Reserved for Mochi and Nori between 2:00 and 4:00 every sunny afternoon.
            </p>
          </HeroUiPopover.Dialog>
        </HeroUiPopover.Content>
      </HeroUiPopover>
    </div>
  );
}
