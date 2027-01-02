import React from "react";
import PinGallery from "./smooth/pin-gallery";
import { natureScene } from "./smooth-data/scenes";
const items = [
  ["summit-clouds", "arch"],
  ["mist-waterfall", "oval"],
  ["glacial-lagoon", "coin"],
  ["terracotta-dunes", "scallop"],
  ["winter-river", "square"]
];
function PinGalleryDemo() {
  return <PinGallery
    items={items.map(([id, style]) => {
      const photo = natureScene(id);
      return { caption: photo.title ?? photo.alt, id, src: photo.src, style };
    })}
  />;
}
export {
  PinGalleryDemo as default
};
