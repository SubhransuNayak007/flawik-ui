import React, { useState } from "react";
import { ChevronsUpDown } from "lucide-react";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "./ShadcnCollapsible";

export default function ShadcnCollapsibleShowcase() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <Collapsible open={open} onOpenChange={setOpen} className="w-full max-w-xs space-y-2">
        <div className="flex items-center justify-between gap-4 px-1">
          <h4 className="text-sm font-semibold text-[var(--text-primary,#0A0A0A)]">
            Miso’s favorite boxes
          </h4>
          <CollapsibleTrigger className="inline-flex size-8 items-center justify-center text-[var(--text-secondary,#525252)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] hover:text-[var(--text-primary,#0A0A0A)]">
            <ChevronsUpDown className="size-4" aria-hidden="true" />
            <span className="sr-only">Toggle boxes</span>
          </CollapsibleTrigger>
        </div>
        <div className="rounded-lg border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] px-3 py-2 text-sm text-[var(--text-primary,#0A0A0A)]">
          Small shoebox by the door
        </div>
        <CollapsibleContent className="space-y-2">
          <div className="rounded-lg border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] px-3 py-2 text-sm text-[var(--text-primary,#0A0A0A)]">
            Flat parcel tray under the desk
          </div>
          <div className="rounded-lg border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] px-3 py-2 text-sm text-[var(--text-primary,#0A0A0A)]">
            Tall paper bag near the bookshelf
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
