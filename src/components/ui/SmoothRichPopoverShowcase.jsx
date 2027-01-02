import React from "react";
"use client";
import RichPopover from "./smooth/rich-popover";
import SmoothButton from "./smooth/smooth-button";
function RichPopoverDemo() {
  return <div className="flex h-64 w-full justify-center pt-4">
      <RichPopover
    href="https://smoothui.dev"
    preview={<img
      alt="SmoothUI homepage preview"
      height={180}
      src="/images/arch/vase.jpg"
      width={288}
    />}
    side="bottom"
    title="SmoothUI"
    trigger={<SmoothButton variant="outline" color="neutral" type="button">
            smoothui.dev
          </SmoothButton>}
  />
    </div>;
}
export {
  RichPopoverDemo as default
};
