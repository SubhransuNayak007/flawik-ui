import React from "react";
"use client";
import SlideVault from "./smooth/slide-vault";
import { GALLERY_ART as art } from "./smooth-examples/shared/gallery-art";
function SlideVaultDemo() {
  return <SlideVault
    aria-label="Change slide"
    src={art.autumnPath.src}
    back={art.shoreFoam.src}
  />;
}
export {
  SlideVaultDemo as default
};
