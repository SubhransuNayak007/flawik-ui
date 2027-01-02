import React from "react";
"use client";
import BloodTransition from "./smooth/blood-transition";
import { TransitionDemoFrame } from "./smooth-examples/transition-demo-frame";
const BloodTransitionDemo = () => <TransitionDemoFrame
  artwork={["redEscarpment", "glacier"]}
  renderTransition={({ children, className, transitionKey }) => <BloodTransition className={className} transitionKey={transitionKey}>
        {children}
      </BloodTransition>}
/>;
var stdin_default = BloodTransitionDemo;
export {
  stdin_default as default
};
