import React from "react";
import LensArchive from "./smooth/lens-archive";
import { GALLERY_ART as a } from "./smooth-examples/shared/gallery-art";
const fullCanvas = true;
const pictures = [
  a.cinema,
  a.summit,
  a.roseSlot,
  a.mirroredPeak,
  a.terraces,
  a.coastalCurve,
  a.glacier,
  a.cloudForest,
  a.roseSlot
].map(({ alt, src }) => ({ id: src, src, title: alt }));
function LensArchiveDemo() {
  return <LensArchive items={pictures} />;
}
export {
  LensArchiveDemo as default,
  fullCanvas
};
