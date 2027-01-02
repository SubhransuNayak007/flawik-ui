import React from "react";
"use client";
import {
  METADATA_DESCRIPTION,
  METADATA_DETAILS,
  METADATA_SCENE
} from "./smooth-examples/shared/demo-fixtures";
import ImageMetadataPreview from "./smooth/image-metadata-preview";
const Example = () => <div className="flex min-h-96 items-center justify-center">
    <ImageMetadataPreview
  alt={METADATA_SCENE.alt}
  description={METADATA_DESCRIPTION}
  filename={`${METADATA_SCENE.id}.webp`}
  imageSrc={METADATA_SCENE.src}
  metadata={METADATA_DETAILS}
/>
  </div>;
var stdin_default = Example;
export {
  stdin_default as default
};
