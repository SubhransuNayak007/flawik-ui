import React from "react";
"use client";
import SwitchboardCard from "./smooth/switchboard-card";
function SwitchboardCardDemo() {
  return <SwitchboardCard
    columns={14}
    randomLights
    rows={5}
    subtitle="Build activity"
    title="Deployments"
    variant="default"
  />;
}
export {
  SwitchboardCardDemo as default
};
