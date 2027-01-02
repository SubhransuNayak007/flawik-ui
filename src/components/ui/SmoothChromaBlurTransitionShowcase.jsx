import React from "react";
"use client";
import ChromaBlurTransition from "./smooth/chroma-blur-transition";
import { TransitionDemoFrame } from "./smooth-examples/transition-demo-frame";
const ChromaBlurTransitionDemo = () => <TransitionDemoFrame
  artwork={["turquoiseFalls", "roseIce"]}
  renderTransition={({ children, className, transitionKey }) => <ChromaBlurTransition className={className} transitionKey={transitionKey}>
        {children}
      </ChromaBlurTransition>}
/>;
var stdin_default = ChromaBlurTransitionDemo;
export {
  stdin_default as default
};
