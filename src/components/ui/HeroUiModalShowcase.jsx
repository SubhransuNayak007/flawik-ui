import React, { useState } from "react";
import HeroUiModal from "./HeroUiModal";

export default function HeroUiModalShowcase() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HeroUiModal isOpen={isOpen} onOpenChange={setIsOpen}>
        <HeroUiModal.Trigger>
          <span className="inline-flex rounded-xl bg-[var(--component-accent-fill,#0071EB)] px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90">
            Open cat notes
          </span>
        </HeroUiModal.Trigger>

        <HeroUiModal.Backdrop variant="blur">
          <HeroUiModal.Container size="sm">
            <HeroUiModal.Dialog>
              <HeroUiModal.CloseTrigger />
              <HeroUiModal.Header>
                <HeroUiModal.Heading>Library cat schedule</HeroUiModal.Heading>
              </HeroUiModal.Header>
              <HeroUiModal.Body>
                <p>
                  Mochi sleeps beside the typography shelf until noon, then moves to the sunlit
                  reading desk for the rest of the afternoon.
                </p>
              </HeroUiModal.Body>
              <HeroUiModal.Footer>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
                >
                  Close
                </button>
              </HeroUiModal.Footer>
            </HeroUiModal.Dialog>
          </HeroUiModal.Container>
        </HeroUiModal.Backdrop>
      </HeroUiModal>
    </div>
  );
}
