import React, { useState } from "react";
import HeroUiAlertDialog from "./HeroUiAlertDialog";

export default function HeroUiAlertDialogShowcase() {
  const [isOpen, setIsOpen] = useState(false);
  const [result, setResult] = useState("Waiting for decision");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3">
        <HeroUiAlertDialog isOpen={isOpen} onOpenChange={setIsOpen}>
          <HeroUiAlertDialog.Trigger>
            <span className="inline-flex h-10 items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-semibold text-[var(--text-primary)] shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--sunken)]">
              Open alert dialog
            </span>
          </HeroUiAlertDialog.Trigger>

          <HeroUiAlertDialog.Backdrop variant="blur" isDismissable isKeyboardDismissDisabled={false}>
            <HeroUiAlertDialog.Container size="sm">
              <HeroUiAlertDialog.Dialog>
                <HeroUiAlertDialog.CloseTrigger />
                <HeroUiAlertDialog.Header>
                  <HeroUiAlertDialog.Icon status="warning" />
                  <HeroUiAlertDialog.Heading>Clear saved cat notes?</HeroUiAlertDialog.Heading>
                </HeroUiAlertDialog.Header>
                <HeroUiAlertDialog.Body>
                  This removes the temporary feeding schedule for Mittens and Tabby from this browser preview.
                </HeroUiAlertDialog.Body>
                <HeroUiAlertDialog.Footer>
                  <button
                    type="button"
                    onClick={() => {
                      setResult("Kept notes");
                      setIsOpen(false);
                    }}
                    className="h-9 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setResult("Cleared notes");
                      setIsOpen(false);
                    }}
                    className="h-9 rounded-xl bg-[var(--component-accent-fill,#0071EB)] px-3.5 text-sm font-semibold text-[var(--text-inverse)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
                  >
                    Clear notes
                  </button>
                </HeroUiAlertDialog.Footer>
              </HeroUiAlertDialog.Dialog>
            </HeroUiAlertDialog.Container>
          </HeroUiAlertDialog.Backdrop>
        </HeroUiAlertDialog>

        <span className="text-xs text-[var(--text-subtle)]">{result}</span>
      </div>
    </div>
  );
}
