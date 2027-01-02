import React from "react";
"use client";
import RimePane from "./smooth/rime-pane";
import { GALLERY_ART as art } from "./smooth-examples/shared/gallery-art";
const fullCanvas = true;
function RimePaneDemo() {
  return <RimePane className="in-[#poster-root]:mx-auto in-[#poster-root]:aspect-[4/3] h-dvh in-[#poster-root]:h-auto w-full in-[#poster-root]:max-w-2xl">
      <img
    src={art.cloudForest.src}
    alt={art.cloudForest.alt}
    width={1200}
    height={800}
    draggable={false}
    className="size-full select-none object-cover"
  />
    </RimePane>;
}
export {
  RimePaneDemo as default,
  fullCanvas
};
