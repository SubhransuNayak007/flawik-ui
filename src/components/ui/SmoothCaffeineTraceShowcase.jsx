import React from "react";
import CaffeineTrace from "./smooth/caffeine-trace";
const doses = [
  { amount: 65, hour: 8.5, label: "08:30 \xB7 Filter" },
  { amount: 97, hour: 10, label: "10:00 \xB7 Espresso" },
  { amount: 105, hour: 12.5, label: "12:30 \xB7 Cold brew" }
];
function CaffeineTraceDemo() {
  return <CaffeineTrace doses={doses} />;
}
export {
  CaffeineTraceDemo as default
};
