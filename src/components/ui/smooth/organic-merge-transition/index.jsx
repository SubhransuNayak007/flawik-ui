import React from "react";
"use client";
import SdfBlobTransition from "../sdf-blob-transition";
const OrganicMergeTransition = ({
  children,
  className,
  duration = 1120,
  onRest,
  transitionKey
}) => <SdfBlobTransition
  className={className}
  duration={duration}
  onRest={onRest}
  transitionKey={transitionKey}
  variant="merge"
>
    {children}
  </SdfBlobTransition>;
var stdin_default = OrganicMergeTransition;
export {
  stdin_default as default
};
