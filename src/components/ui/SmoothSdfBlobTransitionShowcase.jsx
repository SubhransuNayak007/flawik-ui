import React from "react";
"use client";
import SdfBlobTransition from "./smooth/sdf-blob-transition";
import { TransitionDemoFrame } from "./smooth-examples/transition-demo-frame";
const SdfBlobTransitionDemo = () => <TransitionDemoFrame
  artwork={["supper", "cinema"]}
  renderTransition={({ children, className, transitionKey }) => <SdfBlobTransition className={className} transitionKey={transitionKey}>
        {children}
      </SdfBlobTransition>}
/>;
var stdin_default = SdfBlobTransitionDemo;
export {
  stdin_default as default
};
