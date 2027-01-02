import React from "react";
"use client";
import RelayCode from "./smooth/relay-code";
const sampleCodes = ["V6KM-R8NP", "HN4P-Q7KD", "T8JX-5KPW", "R2HX-V6AC"];
function regenerate(current) {
  return sampleCodes[(sampleCodes.indexOf(current) + 1) % sampleCodes.length] ?? "V6KM-R8NP";
}
function RelayCodeDemo() {
  return <div className="grid min-h-64 w-full place-items-center px-3">
      <RelayCode defaultValue="V6KM-R8NP" onRegenerate={regenerate} />
    </div>;
}
export {
  RelayCodeDemo as default
};
