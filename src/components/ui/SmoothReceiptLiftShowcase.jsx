import React from "react";
import ReceiptLift from "./smooth/receipt-lift";
const receipt = {
  date: "Dec 14, 2026",
  lines: [
    { label: "Flat white", value: "\u20AC4.20" },
    { label: "Filter", value: "\u20AC3.10" },
    { label: "Pear tart", value: "\u20AC5.50" }
  ],
  total: "\u20AC12.80",
  vendor: "Railway Coffee"
};
function ReceiptLiftDemo() {
  return <ReceiptLift
    receipt={receipt}
    receiptImage="/examples/receipt-lift/railway-coffee.svg"
  />;
}
export {
  ReceiptLiftDemo as default
};
