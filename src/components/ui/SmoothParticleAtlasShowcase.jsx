import React from "react";
"use client";
import ParticleAtlas from "./smooth/particle-atlas";
function ParticleAtlasDemo() {
  return <ParticleAtlas density={2e3} />;
}
export {
  ParticleAtlasDemo as default
};
