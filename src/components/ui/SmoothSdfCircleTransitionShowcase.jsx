import React from "react";
"use client";
import SdfCircleTransition from "./smooth/sdf-circle-transition";
import { TransitionDemoFrame } from "./smooth-examples/transition-demo-frame";
const SdfCircleTransitionDemo = () => <TransitionDemoFrame
  artwork={["dawn", "winterCascade"]}
  renderTransition={({ children, className, transitionKey }) => <SdfCircleTransition className={className} transitionKey={transitionKey}>
        {children}
      </SdfCircleTransition>}
/>;
var stdin_default = SdfCircleTransitionDemo;
export {
  stdin_default as default
};
