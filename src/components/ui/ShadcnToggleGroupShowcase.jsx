import * as React from "react";
import { AlignLeftIcon, AlignCenterIcon, AlignRightIcon } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "./ShadcnToggleGroup";

export default function ShadcnToggleGroupShowcase() {
  const [align, setAlign] = React.useState("center");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3">
        <ToggleGroup
          type="single"
          variant="outline"
          value={align}
          onValueChange={(v) => v && setAlign(v)}
          aria-label="Caption alignment"
        >
          <ToggleGroupItem value="left" aria-label="Align left">
            <AlignLeftIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="Align center">
            <AlignCenterIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="Align right">
            <AlignRightIcon />
          </ToggleGroupItem>
        </ToggleGroup>
        <p className="text-xs text-[var(--text-secondary,#525252)]">
          Alignment: <span className="font-semibold text-[var(--text-primary,#0A0A0A)]">{align}</span>
        </p>
      </div>
    </div>
  );
}
