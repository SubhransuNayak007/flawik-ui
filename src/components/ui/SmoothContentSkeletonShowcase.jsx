import React from "react";
"use client";
import ContentSkeleton from "./smooth/content-skeleton";
import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { DemoOptionButton, DemoOptionsPanel } from "./smooth-examples/demo-options";
import { GALLERY_ART } from "./smooth-examples/shared/gallery-art";
const LOADING_MS = 1250;
function ContentSkeletonDemo() {
  const stage = useRef(null);
  const inView = useInView(stage, { amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [pending, setPending] = useState(true);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    if (!inView || reduceMotion || manual || !pending) {
      return;
    }
    const timeout = window.setTimeout(() => setPending(false), LOADING_MS);
    return () => window.clearTimeout(timeout);
  }, [inView, manual, pending, reduceMotion]);
  return <div
    className="w-full max-w-xs motion-reduce:[&_.animate-pulse]:animate-none"
    ref={stage}
  >
      <article className="grid gap-3 rounded-2xl border border-border bg-card p-3">
        <ContentSkeleton
    className="overflow-hidden rounded-xl"
    loading={pending}
  >
          <img
    alt={GALLERY_ART.cloudForest.alt}
    className="aspect-[16/9] w-full object-cover"
    height={168}
    loading="eager"
    src={GALLERY_ART.cloudForest.src}
    width={300}
  />
        </ContentSkeleton>
        <div className="space-y-1 px-1 pb-1">
          <ContentSkeleton className="w-fit rounded-md" loading={pending}>
            <p className="font-semibold text-foreground">Field Notes</p>
          </ContentSkeleton>
          <ContentSkeleton className="w-fit rounded-md" loading={pending}>
            <p className="text-muted-foreground text-sm">Photography journal</p>
          </ContentSkeleton>
        </div>
      </article>
      <DemoOptionsPanel>
        <DemoOptionButton
    onClick={() => {
      setManual(true);
      setPending((value) => !value);
    }}
  >
          {pending ? "Show content" : "Show skeleton"}
        </DemoOptionButton>
      </DemoOptionsPanel>
    </div>;
}
export {
  ContentSkeletonDemo as default
};
