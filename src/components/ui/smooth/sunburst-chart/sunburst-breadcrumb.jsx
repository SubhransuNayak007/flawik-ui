import React from "react";
"use client";
import { withPolarLayer } from "../polar-chart";
import { cn } from "../../smooth-lib/utils";
import { ChevronRight } from "lucide-react";
import { useSunburst } from "./sunburst-context";
function SunburstBreadcrumbImpl({
  className,
  children,
  ...props
}) {
  const sun = useSunburst();
  return <nav
    {...props}
    data-slot="chart-sunburst-breadcrumb"
    aria-label={props["aria-label"] ?? sun.messages.sunburstBreadcrumb}
    className={cn("w-full", className)}
  >
      {children ?? <ol className="flex flex-wrap items-center justify-center gap-1 text-sm">
          {sun.breadcrumb.map((item, index) => <li key={item.id} className="flex items-center gap-1">
              {index > 0 && <ChevronRight
    aria-hidden="true"
    className="size-3.5 text-muted-foreground"
  />}
              {item.isCurrent ? <span
    aria-current="page"
    className="font-medium text-foreground"
  >
                  {item.label}
                </span> : <button
    type="button"
    onClick={() => sun.zoomTo(item.id)}
    className="rounded-sm text-muted-foreground underline-offset-4 transition-colors duration-(--motion-hover-duration) ease-(--motion-hover-easing) hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
  >
                  {item.label}
                </button>}
            </li>)}
        </ol>}
    </nav>;
}
const SunburstBreadcrumb = withPolarLayer(
  SunburstBreadcrumbImpl,
  "before"
);
export {
  SunburstBreadcrumb
};
