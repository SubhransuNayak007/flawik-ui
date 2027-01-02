import React from "react";
import SpectralPass from "./smooth/spectral-pass";
import { DEMO_CAST } from "./smooth-examples/shared/demo-cast";
const members = [
  {
    id: DEMO_CAST.zara.id,
    name: DEMO_CAST.zara.name,
    number: "FIELD / M\u201302041",
    portrait: DEMO_CAST.zara.src,
    title: "Field photographer"
  },
  {
    id: DEMO_CAST.jun.id,
    name: DEMO_CAST.jun.name,
    number: "FIELD / M\u201302042",
    portrait: DEMO_CAST.jun.src,
    title: "Archive editor"
  }
];
function SpectralPassDemo() {
  return <div className="dark grid min-h-[min(22rem,100dvh)] w-full place-items-center bg-smooth-100 px-5 py-5">
      <SpectralPass collection="Fieldwork Society" members={members} />
    </div>;
}
export {
  SpectralPassDemo as default
};
