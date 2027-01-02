import React from "react";
"use client";
import HoverExpand from "./smooth/hover-expand";
import { castAnimals } from "./smooth-data/cast";
const items = [
  castAnimals[0],
  castAnimals[3],
  castAnimals[6],
  castAnimals[9],
  castAnimals[15]
].map((image) => ({
  alt: image.alt,
  description: image.role,
  id: image.id,
  image: image.src,
  title: image.name
}));
function HoverExpandDemo() {
  return <HoverExpand
    className="mx-auto h-64 max-w-4xl sm:h-80"
    items={items}
    orientation="horizontal"
  />;
}
export {
  HoverExpandDemo as default
};
