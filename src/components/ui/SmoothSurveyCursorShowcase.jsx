import React from "react";
"use client";
import SurveyCursor from "./smooth/survey-cursor";
import { GALLERY_ART as art } from "./smooth-examples/shared/gallery-art";
const fullCanvas = true;
function SurveyCursorDemo() {
  return <SurveyCursor
    resting
    className="in-[#poster-root]:mx-auto in-[#poster-root]:aspect-[4/3] h-dvh in-[#poster-root]:h-auto w-full in-[#poster-root]:max-w-2xl"
  >
      <img
    {...art.winter}
    alt={art.winter.alt}
    className="size-full object-cover absolute inset-0 h-full w-full"
  />
    </SurveyCursor>;
}
export {
  SurveyCursorDemo as default,
  fullCanvas
};
