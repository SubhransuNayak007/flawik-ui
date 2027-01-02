import React from "react";
"use client";
import OrbitTypeCursor from "./smooth/orbit-type-cursor";
import { GALLERY_ART as art } from "./smooth-examples/shared/gallery-art";
const fullCanvas = true;
function OrbitTypeCursorDemo() {
  return <OrbitTypeCursor
    resting
    className="in-[#poster-root]:mx-auto in-[#poster-root]:aspect-[4/3] h-dvh in-[#poster-root]:h-auto w-full in-[#poster-root]:max-w-2xl"
    label="EXPLORE THE CANYON · EXPLORE ·"
  >
      <img
    {...art.inkTide}
    alt={art.inkTide.alt}
    className="size-full object-cover brightness-75 absolute inset-0 h-full w-full"
  />
    </OrbitTypeCursor>;
}
export {
  OrbitTypeCursorDemo as default,
  fullCanvas
};
