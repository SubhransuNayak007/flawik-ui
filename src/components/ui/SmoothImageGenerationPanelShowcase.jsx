import React from "react";
"use client";
import ImageGenerationPanel from "./smooth/image-generation-panel";
import { useInterfaceSound } from "./smooth/interface-sounds";
import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { GALLERY_ART } from "./smooth-examples/shared/gallery-art";
const SCRIPTED_PROMPT = "An isolated coast in warm evening light";
const ASPECT_RATIO = "16 / 9";
const IN_VIEW_AMOUNT = 0.25;
const TYPE_MS = 22;
const LEAD_IN_MS = 400;
const QUEUE_MS = 500;
const RAMP_MS = 2300;
const HOLD_MS = 2600;
const PROGRESS_QUANTUM = 100;
const RESULTS = ["volcanic-coast", "tidal-cove", "turquoise-canyon"];
const SCENES = [
  GALLERY_ART.coast,
  GALLERY_ART.cove,
  GALLERY_ART.river
];
const makeImage = (batch) => {
  const index = batch % SCENES.length;
  const scene = SCENES[index] ?? SCENES[0];
  const result = RESULTS[index] ?? RESULTS[0];
  return [
    {
      alt: scene.alt,
      id: String(batch),
      preview: `/images/footer/valley-land.webp`,
      src: scene.src
    }
  ];
};
function ImageGenerationPanelDemo() {
  const reduced = useReducedMotion();
  const play = useInterfaceSound();
  const requested = useRef(false);
  const feedback = useEffectEvent((cue) => {
    if (requested.current) {
      play(cue);
      if (cue === "success") {
        requested.current = false;
      }
    }
  });
  const [prompt, setPrompt] = useState("");
  const [typing, setTyping] = useState(true);
  const [status, setStatus] = useState("idle");
  const [images, setImages] = useState([]);
  const [progress, setProgress] = useState(0);
  const [run, setRun] = useState(0);
  const batchRef = useRef(0);
  const stageRef = useRef(null);
  const isInView = useInView(stageRef, { amount: IN_VIEW_AMOUNT });
  const [isTabVisible, setIsTabVisible] = useState(true);
  useEffect(() => {
    const sync = () => setIsTabVisible(!document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  const isPlaying = isInView && isTabVisible;
  useEffect(() => {
    if (reduced) {
      setPrompt(SCRIPTED_PROMPT);
      setImages(makeImage(run));
      setProgress(1);
      setStatus("done");
      setTyping(false);
      feedback("success");
      return;
    }
    if (!isPlaying) {
      return;
    }
    let cancelled = false;
    let frameId = 0;
    const timeouts = /* @__PURE__ */ new Set();
    const sleep = (ms) => new Promise((resolve) => {
      const id = window.setTimeout(() => {
        timeouts.delete(id);
        resolve();
      }, ms);
      timeouts.add(id);
    });
    const typeOut = async (text) => {
      for (let index = 1; index <= text.length; index += 1) {
        if (cancelled) {
          return;
        }
        setPrompt(text.slice(0, index));
        await sleep(TYPE_MS);
      }
    };
    const rampProgress = () => new Promise((resolve) => {
      const startedAt = performance.now();
      let lastCommitted = -1;
      const step = (now) => {
        if (cancelled) {
          resolve();
          return;
        }
        const ratio = Math.min(1, (now - startedAt) / RAMP_MS);
        const quantized = Math.round(ratio * PROGRESS_QUANTUM) / PROGRESS_QUANTUM;
        if (quantized !== lastCommitted) {
          lastCommitted = quantized;
          setProgress(quantized);
        }
        if (ratio < 1) {
          frameId = requestAnimationFrame(step);
          return;
        }
        resolve();
      };
      frameId = requestAnimationFrame(step);
    });
    const cycle = async () => {
      while (!cancelled) {
        const batch = batchRef.current;
        batchRef.current += 1;
        setStatus("idle");
        setTyping(true);
        setPrompt("");
        setImages([]);
        setProgress(0);
        await sleep(LEAD_IN_MS);
        if (cancelled) {
          return;
        }
        await typeOut(SCRIPTED_PROMPT);
        if (cancelled) {
          return;
        }
        setTyping(false);
        setStatus("queued");
        await sleep(QUEUE_MS);
        if (cancelled) {
          return;
        }
        setImages(makeImage(batch));
        setStatus("generating");
        feedback("progress");
        await rampProgress();
        if (cancelled) {
          return;
        }
        setProgress(1);
        setStatus("done");
        feedback("success");
        await sleep(HOLD_MS);
      }
    };
    cycle();
    return () => {
      cancelled = true;
      cancelAnimationFrame(frameId);
      for (const id of timeouts) {
        window.clearTimeout(id);
      }
    };
  }, [isPlaying, reduced, run]);
  return <div className="flex w-full justify-center px-4 py-8" ref={stageRef}>
      <ImageGenerationPanel
    aspectRatio={ASPECT_RATIO}
    aspectRatios={[]}
    chrome="minimal"
    className="max-w-xl"
    composerPlacement="bottom"
    count={1}
    images={images}
    onGenerate={() => {
      requested.current = true;
      setRun((value) => value + 1);
    }}
    presets={[]}
    progress={progress}
    prompt={prompt}
    status={status}
    typing={typing}
  />
    </div>;
}
export {
  ImageGenerationPanelDemo as default
};
