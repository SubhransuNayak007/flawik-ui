import React from "react";
"use client";
import InteractiveImageSelector from "./smooth/interactive-image-selector";
import { getAvatarUrl } from "./smooth-data";
import { castPeople } from "./smooth-data/cast";
const photos = castPeople.slice(0, 6).map((portrait, index) => ({
  alt: portrait.alt,
  id: index + 1,
  src: getAvatarUrl(portrait.src)
}));
function InteractiveImageSelectorDemo() {
  return <InteractiveImageSelector className="max-w-sm" images={photos} />;
}
export {
  InteractiveImageSelectorDemo as default
};
