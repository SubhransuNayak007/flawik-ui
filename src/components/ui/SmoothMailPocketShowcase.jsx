import React from "react";
"use client";
import MailPocket from "./smooth/mail-pocket";
import { GALLERY_ART as art } from "./smooth-examples/shared/gallery-art";
function MailPocketDemo() {
  return <MailPocket
    aria-label="Open letter"
    defaultPressed
    src={art.mirroredPeak.src}
  />;
}
export {
  MailPocketDemo as default
};
