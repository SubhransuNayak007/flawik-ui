import React from "react";
"use client";
import InkInvertCursor from "./smooth/ink-invert-cursor";
import { GALLERY_ART as art } from "./smooth-examples/shared/gallery-art";
const fullCanvas = true;
function InkInvertCursorDemo() {
  return <InkInvertCursor
    resting
    className="in-[#poster-root]:mx-auto in-[#poster-root]:aspect-[4/3] h-dvh in-[#poster-root]:h-auto w-full in-[#poster-root]:max-w-2xl"
  >
      <img
    {...art.waterfall}
    alt={art.waterfall.alt}
    className="size-full object-cover absolute inset-0 h-full w-full"
  />
    </InkInvertCursor>;
}
export {
  InkInvertCursorDemo as default,
  fullCanvas
};
