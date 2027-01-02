import React from "react";
"use client";
import OrganicMergeTransition from "./smooth/organic-merge-transition";
import { TransitionDemoFrame } from "./smooth-examples/transition-demo-frame";
const OrganicMergeTransitionDemo = () => <TransitionDemoFrame
  artwork={["sunlitGrove", "poppyField"]}
  renderTransition={({ children, className, transitionKey }) => <OrganicMergeTransition
    className={className}
    transitionKey={transitionKey}
  >
        {children}
      </OrganicMergeTransition>}
/>;
var stdin_default = OrganicMergeTransitionDemo;
export {
  stdin_default as default
};
