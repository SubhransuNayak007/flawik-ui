import React from "react";
"use client";
import CertificateStack from "./smooth/certificate-stack";
import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { DemoOptionButton, DemoOptionsPanel } from "./smooth-examples/demo-options";
function CertificateStackDemo() {
  const [replay, setReplay] = useState(0);
  return <div className="relative grid min-h-[min(24rem,100dvh)] w-full place-items-center px-4 py-6">
      <CertificateStack
    date="14 December 2026"
    issuer="Fieldwork Press"
    name="Edu Calvo"
    portrait={<img
      alt=""
      height={112}
      width={112}
      src="/images/cats/moon-cat.jpg"
    />}
    replayKey={replay}
  />
      <DemoOptionsPanel>
        <DemoOptionButton onClick={() => setReplay((n) => n + 1)}>
          <RotateCcw aria-hidden="true" className="size-4" /> Replay
        </DemoOptionButton>
      </DemoOptionsPanel>
    </div>;
}
export {
  CertificateStackDemo as default
};
