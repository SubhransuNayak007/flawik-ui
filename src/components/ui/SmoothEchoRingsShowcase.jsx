import React from "react";
"use client";
import EchoRings from "./smooth/echo-rings";
import { GALLERY_ART as art } from "./smooth-examples/shared/gallery-art";
const fullCanvas = true;
function EchoRingsDemo() {
  return <EchoRings
    resting
    className="in-[#poster-root]:mx-auto in-[#poster-root]:aspect-[4/3] h-dvh in-[#poster-root]:h-auto w-full in-[#poster-root]:max-w-2xl"
  >
      <img
    {...art.mirroredPeak}
    alt={art.mirroredPeak.alt}
    className="size-full object-cover absolute inset-0 h-full w-full"
  />
    </EchoRings>;
}
export {
  EchoRingsDemo as default,
  fullCanvas
};
