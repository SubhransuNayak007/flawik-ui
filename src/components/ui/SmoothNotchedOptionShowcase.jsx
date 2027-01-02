import React from "react";
import NotchedOption from "./smooth/notched-option";
function NotchedOptionDemo() {
  return <NotchedOption
    label="Extended coverage"
    description="Two more years of accidental damage protection."
    price="$49"
    defaultChecked
  />;
}
export {
  NotchedOptionDemo as default
};
