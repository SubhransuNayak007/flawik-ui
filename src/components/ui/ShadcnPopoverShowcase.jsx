import * as React from "react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
} from "./ShadcnPopover";

export default function ShadcnPopoverShowcase() {
  const [bowlGrams, setBowlGrams] = React.useState("65");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <Popover>
        <PopoverTrigger>Meal settings</PopoverTrigger>
        <PopoverContent align="center">
          <PopoverHeader>
            <PopoverTitle>Kibble portion</PopoverTitle>
            <PopoverDescription>
              Set the evening scoop weight for Miso.
            </PopoverDescription>
          </PopoverHeader>
          <div className="mt-3 grid gap-2">
            <label
              htmlFor="kibble-grams"
              className="text-xs font-semibold text-[var(--text-primary,#0A0A0A)]"
            >
              Grams per meal
            </label>
            <input
              id="kibble-grams"
              type="number"
              min="20"
              max="150"
              value={bowlGrams}
              onChange={(e) => setBowlGrams(e.target.value)}
              className="h-8 w-full rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--bg,#FFFFFF)] px-2.5 text-sm text-[var(--text-primary,#0A0A0A)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
            />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
