import React from "react";
"use client";
import StaggerFromEdges from "./smooth/stagger-from-edges";
function StaggerFromEdgesDemo() {
  return <div className="grid min-h-56 w-full place-items-center px-4 text-center">
      <StaggerFromEdges className="font-allo-display font-semibold text-[clamp(1.5rem,8vw,2.25rem)] tracking-tight">
        Meet in the middle.
      </StaggerFromEdges>
    </div>;
}
export {
  StaggerFromEdgesDemo as default
};
