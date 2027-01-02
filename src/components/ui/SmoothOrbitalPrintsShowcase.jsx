import React from "react";
"use client";
import OrbitalPrints from "./smooth/orbital-prints";
import { GALLERY_ART } from "./smooth-examples/shared/gallery-art";
const prints = [
  GALLERY_ART.shoreFoam,
  GALLERY_ART.goldenMeadow,
  GALLERY_ART.autumnPath,
  GALLERY_ART.sandstoneWindow,
  GALLERY_ART.cloudForest,
  GALLERY_ART.roseIce,
  GALLERY_ART.sapphireLake,
  GALLERY_ART.redEscarpment,
  GALLERY_ART.poppyField,
  GALLERY_ART.inkTide,
  GALLERY_ART.turquoiseFalls,
  GALLERY_ART.sunlitGrove
];
function OrbitalPrintsDemo() {
  return <OrbitalPrints images={prints} />;
}
export {
  OrbitalPrintsDemo as default
};
