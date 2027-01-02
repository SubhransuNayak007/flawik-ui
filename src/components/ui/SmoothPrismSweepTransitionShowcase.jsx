import React from "react";
"use client";
import PrismSweepTransition from "./smooth/prism-sweep-transition";
import { GALLERY_ART } from "./smooth-examples/shared/gallery-art";
import { TransitionDemoFrame } from "./smooth-examples/transition-demo-frame";
const PrismSweepTransitionDemo = () => <TransitionDemoFrame
  artwork={["coast", "river"]}
  renderTransition={({ children, className, transitionKey }) => <PrismSweepTransition
    className={className}
    direction="left"
    duration={1500}
    transitionKey={transitionKey}
  >
        <div className="relative">
          {children}
          <div className="pointer-events-none absolute inset-0 grid place-items-center bg-smooth-1000/15 font-semibold text-4xl text-on-brand tracking-tighter drop-shadow-sm sm:text-6xl">
            {transitionKey === GALLERY_ART.coast.src ? "Coast" : "River"}
          </div>
        </div>
      </PrismSweepTransition>}
/>;
var stdin_default = PrismSweepTransitionDemo;
export {
  stdin_default as default
};
