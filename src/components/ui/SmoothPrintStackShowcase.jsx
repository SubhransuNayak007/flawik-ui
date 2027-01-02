import React from "react";
"use client";
import PrintStack from "./smooth/print-stack";
import { GALLERY_ART as art } from "./smooth-examples/shared/gallery-art";
const photos = [art.supper, art.poppyField, art.glacierFace, art.cinema];
function PrintStackDemo() {
  return <PrintStack images={photos} />;
}
export {
  PrintStackDemo as default
};
