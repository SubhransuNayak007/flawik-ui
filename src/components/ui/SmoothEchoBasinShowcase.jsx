import React from "react";
"use client";
import EchoBasin from "./smooth/echo-basin";
import { GALLERY_ART as art } from "./smooth-examples/shared/gallery-art";
const fullCanvas = true;
function EchoBasinDemo() {
  return <EchoBasin className="in-[#poster-root]:mx-auto in-[#poster-root]:aspect-[4/3] h-dvh in-[#poster-root]:h-auto w-full in-[#poster-root]:max-w-2xl cursor-pointer">
      <img
    src={art.turquoiseFalls.src}
    alt={art.turquoiseFalls.alt}
    width={1200}
    height={800}
    draggable={false}
    className="size-full select-none object-cover"
  />
    </EchoBasin>;
}
export {
  EchoBasinDemo as default,
  fullCanvas
};
