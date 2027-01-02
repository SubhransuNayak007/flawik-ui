import React from "react";
"use client";
import ProofCursor from "./smooth/proof-cursor";
import { GALLERY_ART as art } from "./smooth-examples/shared/gallery-art";
const fullCanvas = true;
function ProofCursorDemo() {
  return <ProofCursor
    resting
    className="in-[#poster-root]:mx-auto in-[#poster-root]:aspect-[4/3] h-dvh in-[#poster-root]:h-auto w-full in-[#poster-root]:max-w-2xl"
    preview={art.inkTide.src}
  >
      <img
    {...art.inkTide}
    alt={art.inkTide.alt}
    className="size-full object-cover grayscale absolute inset-0 h-full w-full"
  />
    </ProofCursor>;
}
export {
  ProofCursorDemo as default,
  fullCanvas
};
