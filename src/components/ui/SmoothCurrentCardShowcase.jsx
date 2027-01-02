import React from "react";
import CurrentCard from "./smooth/current-card";
const fullCanvas = true;
function CurrentCardDemo() {
  return <div className="grid min-h-[var(--demo-stage-height,20rem)] w-full place-items-center px-5 py-5">
      <div className="w-full max-w-[min(26rem,62dvh)]">
        <CurrentCard
    className="rounded-2xl"
    first={{
      alt: "Pastoral Landscape: The Roman Campagna, Claude Lorrain",
      src: "/images/footer/valley-sky.webp"
    }}
    second={{
      alt: "The Oxbow, Thomas Cole",
      src: "/images/arch/vase.jpg"
    }}
  />
      </div>
    </div>;
}
export {
  CurrentCardDemo as default,
  fullCanvas
};
