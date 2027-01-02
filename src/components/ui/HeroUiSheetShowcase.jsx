import React, { useState } from "react";
import HeroUiSheet from "./HeroUiSheet";

export default function HeroUiSheetShowcase() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HeroUiSheet isOpen={open} onOpenChange={setOpen} placement="bottom">
        <HeroUiSheet.Trigger>
          <button
            type="button"
            className="rounded-xl bg-[var(--component-accent-fill,#0071EB)] px-4 py-2 text-sm font-semibold text-[var(--text-inverse)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            Open cat log sheet
          </button>
        </HeroUiSheet.Trigger>
        <HeroUiSheet.Backdrop>
          <HeroUiSheet.Content>
            <HeroUiSheet.Handle />
            <HeroUiSheet.Header>
              <HeroUiSheet.Title>Afternoon reading room log</HeroUiSheet.Title>
            </HeroUiSheet.Header>
            <HeroUiSheet.Body className="space-y-3">
              <p>
                Mittens returned to the typography aisle after checking the sunlit desk near
                the courtyard door.
              </p>
              <HeroUiSheet.Close>
                <button
                  type="button"
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
                >
                  Done
                </button>
              </HeroUiSheet.Close>
            </HeroUiSheet.Body>
          </HeroUiSheet.Content>
        </HeroUiSheet.Backdrop>
      </HeroUiSheet>
    </div>
  );
}
