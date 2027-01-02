import React from "react";
import InvoicePleat from "./smooth/invoice-pleat";
const items = [
  { label: "Studio membership", value: "\u20AC24.00" },
  { label: "Extra storage", value: "\u20AC5.00" },
  { label: "Studio credit", value: "\u2212\u20AC4.00" }
];
const url = "data:text/plain;charset=utf-8,Studio%20membership%0AInvoice%20ST-0126%0AStudio%20membership%3A%20EUR%2024.00%0AExtra%20storage%3A%20EUR%205.00%0AStudio%20credit%3A%20EUR%20-4.00%0ATotal%3A%20EUR%2025.00";
function InvoicePleatDemo() {
  return <InvoicePleat
    downloadUrl={url}
    invoiceNumber="ST-0126"
    portrait={<img
      alt=""
      height={112}
      width={112}
      src="/images/footer/valley-sky.webp"
    />}
    items={items}
    total="€25.00"
  />;
}
export {
  InvoicePleatDemo as default
};
