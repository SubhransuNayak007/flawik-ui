import React from "react";
"use client";
import ReactionPicker from "./smooth/reaction-picker";
function ReactionPickerDemo() {
  return <div className="flex min-h-80 w-full justify-center pt-10">
      <div>
        <ReactionPicker />
      </div>
    </div>;
}
export {
  ReactionPickerDemo as default
};
