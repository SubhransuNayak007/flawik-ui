import * as React from "react";
import { Label } from "./ShadcnLabel";

export default function ShadcnLabelShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex items-center gap-2.5">
        <input
          id="shadcn-label-terms"
          type="checkbox"
          defaultChecked
          className="size-4 accent-[var(--component-accent,#007AFF)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        />
        <Label htmlFor="shadcn-label-terms">
          Include cat sample copy in previews
        </Label>
      </div>
    </div>
  );
}
