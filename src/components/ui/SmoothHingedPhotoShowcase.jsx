import React from "react";
import HingedPhoto from "./smooth/hinged-photo";
const photo = (slug, label) => ({
  image: <img
    alt={label}
    src={`/images/cats/moon-cat.jpg`}
    className="absolute inset-0 h-full w-full"
  />,
  label
});
const cover = photo("mirrored-peak", "Mirrored peak");
const photos = [
  photo("turquoise-falls", "Turquoise falls"),
  photo("coastal-curve", "Coastal curve"),
  photo("sandstone-window", "Sandstone window")
];
function HingedPhotoDemo() {
  return <HingedPhoto cover={cover} photos={photos} />;
}
export {
  HingedPhotoDemo as default
};
