import React from "react";
"use client";
import LoupeCaption from "./smooth/loupe-caption";
import { GALLERY_ART as art } from "./smooth-examples/shared/gallery-art";
const fullCanvas = true;
function LoupeCaptionDemo() {
  return <LoupeCaption
    resting
    className="in-[#poster-root]:mx-auto in-[#poster-root]:aspect-[4/3] h-dvh in-[#poster-root]:h-auto w-full in-[#poster-root]:max-w-2xl"
    label="After hours"
    preview={art.supper.src}
  >
      <img
    {...art.cinema}
    alt={art.cinema.alt}
    className="size-full object-cover absolute inset-0 h-full w-full"
  />
    </LoupeCaption>;
}
export {
  LoupeCaptionDemo as default,
  fullCanvas
};
