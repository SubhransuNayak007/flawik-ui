import * as React from "react";
import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "./ShadcnTooltip";

export default function ShadcnTooltipShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <TooltipProvider delayDuration={100}>
        <Tooltip>
          <TooltipTrigger>Hover me</TooltipTrigger>
          <TooltipContent side="top">
            Copy this component into your app
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}
