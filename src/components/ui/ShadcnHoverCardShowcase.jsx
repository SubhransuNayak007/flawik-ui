import * as React from "react";
import { CatIcon } from "lucide-react";
import { HoverCard, HoverCardTrigger, HoverCardContent } from "./ShadcnHoverCard";

export default function ShadcnHoverCardShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HoverCard openDelay={120}>
        <HoverCardTrigger>@flawik-cat</HoverCardTrigger>
        <HoverCardContent>
          <div className="flex gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--sunken,#F5F5F5)] text-[var(--text-primary,#0A0A0A)]">
              <CatIcon className="size-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-[var(--text-primary,#0A0A0A)]">
                Flawik Cat
              </h4>
              <p className="text-sm text-[var(--text-secondary,#525252)]">
                Naps beside the stylesheet and keeps every component strictly monochrome.
              </p>
              <p className="pt-1 text-xs text-[var(--text-subtle,#737373)]">
                In the library since day one
              </p>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
    </div>
  );
}
