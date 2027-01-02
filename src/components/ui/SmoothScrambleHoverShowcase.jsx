import React from "react";
"use client";
import ScrambleHover from "./smooth/scramble-hover";
function ScrambleHoverDemo() {
  return <div className="font-medium text-4xl tracking-tight">
      <ScrambleHover duration={800} speed={50}>
        SmoothUI
      </ScrambleHover>
    </div>;
}
export {
  ScrambleHoverDemo as default
};
