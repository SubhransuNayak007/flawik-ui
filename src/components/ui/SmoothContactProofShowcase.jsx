import React from "react";
import ContactProof from "./smooth/contact-proof";
const samples = [
  { caption: "Tidal cove", src: "/images/footer/valley-land.webp" },
  {
    caption: "Dunes at dusk",
    src: "/images/footer/valley-sky.webp"
  },
  {
    caption: "Emerald forest",
    src: "/images/arch/vase.jpg"
  },
  {
    caption: "Glacial lagoon",
    src: "/images/cats/moon-cat.jpg"
  }
];
function ContactProofDemo() {
  return <ContactProof samples={samples} />;
}
export {
  ContactProofDemo as default
};
