import React from "react";
import PhotoReflow from "./smooth/photo-reflow";
const scenes = [
  ["rose-slot", "Rose sandstone"],
  ["sapphire-lake", "Sapphire lake"],
  ["autumn-path", "Autumn path"]
];
const photos = scenes.map(([id, label]) => ({
  id,
  image: <img
    alt={label}
    src={`/images/footer/valley-land.webp`}
    className="absolute inset-0 h-full w-full"
  />,
  label
}));
function PhotoReflowDemo() {
  return <PhotoReflow photos={photos} />;
}
export {
  PhotoReflowDemo as default
};
