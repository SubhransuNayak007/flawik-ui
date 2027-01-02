import React from "react";
"use client";
import ShutterPrint from "./smooth/shutter-print";
import { GALLERY_ART as art } from "./smooth-examples/shared/gallery-art";
function ShutterPrintDemo() {
  return <ShutterPrint
    aria-label="Flip print"
    src={art.goldenMeadow.src}
    back={art.shoreFoam.src}
  />;
}
export {
  ShutterPrintDemo as default
};
