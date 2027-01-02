import * as React from "react";
import { Toaster, toast } from "./ShadcnSonner";

export default function ShadcnSonnerShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() =>
            toast.success("Bowl refilled", {
              description: "Miso has fresh kibble on the shelf.",
            })
          }
          className="inline-flex h-9 items-center rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] px-3.5 text-sm font-semibold text-[var(--text-primary,#0A0A0A)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          Show toast
        </button>
        <button
          type="button"
          onClick={() =>
            toast.info("Flawik updated", {
              description: "Batch C primitives are ready to copy.",
            })
          }
          className="inline-flex h-9 items-center rounded-md bg-[var(--component-accent-fill,#0071EB)] px-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          Info toast
        </button>
      </div>
      <Toaster />
    </div>
  );
}
