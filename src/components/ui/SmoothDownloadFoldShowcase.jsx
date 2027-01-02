import React from "react";
"use client";
import DownloadFold from "./smooth/download-fold";
import { GALLERY_ART as art } from "./smooth-examples/shared/gallery-art";
function DownloadFoldDemo() {
  return <DownloadFold preview download="coast.webp" href={art.redEscarpment.src} />;
}
export {
  DownloadFoldDemo as default
};
