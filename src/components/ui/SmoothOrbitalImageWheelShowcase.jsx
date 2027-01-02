import React from "react";
"use client";
import OrbitalImageWheel from "./smooth/orbital-image-wheel";
import { GALLERY_ART } from "./smooth-examples/shared/gallery-art";
const MOTIFS = [
  "alpine",
  "forest",
  "coast",
  "glacier",
  "terraces",
  "terracotta",
  "winter",
  "river"
];
const items = MOTIFS.map((id) => ({
  alt: GALLERY_ART[id].alt,
  id,
  image: GALLERY_ART[id].src,
  label: id
}));
function OrbitalImageWheelDemo() {
  return <div className="mx-auto flex w-full max-w-lg flex-col items-center gap-4 px-4 py-8">
      <OrbitalImageWheel autoRotate autoRotateSpeed={10} items={items} snap />
    </div>;
}
export {
  OrbitalImageWheelDemo as default
};
