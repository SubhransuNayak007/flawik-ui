import React from "react";
"use client";
import InkFilters from "./smooth/ink-filters";
import { useState } from "react";
const sports = [
  { label: "Cycling", value: "cycling" },
  { label: "Tennis", value: "tennis" },
  { label: "Running", value: "running" }
];
const listings = Array.from({ length: 24 }, (_, index) => {
  const labels = /* @__PURE__ */ new Set();
  if (index < 17) {
    labels.add("cycling");
  }
  if (index % 2 === 0) {
    labels.add("running");
  }
  if (index < 11 || index >= 17 && index < 22) {
    labels.add("tennis");
  }
  return labels;
});
function InkFiltersDemo() {
  const [selected, setSelected] = useState([]);
  const count = listings.filter(
    (listing) => selected.every((option) => listing.has(option))
  ).length;
  return <div className="grid min-h-56 w-full place-items-center px-3 py-6">
      <InkFilters
    count={count}
    onValueChange={setSelected}
    options={sports}
    value={selected}
  />
    </div>;
}
export {
  InkFiltersDemo as default
};
