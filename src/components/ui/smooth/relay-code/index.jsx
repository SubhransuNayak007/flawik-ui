import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { Check, Copy, RotateCw } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  DURATION_INSTANT,
  EASE_OUT,
  SPRING_DEFAULT
} from "../../smooth-lib/animation";
import { getCodeFrame, REVEAL_STEPS, TICK_MS } from "./scramble";
const feedbackDuration = 1800;
const iconTransition = { duration: 0.3, ease: EASE_OUT };
const controlClass = "focus-ring state-transition grid size-11 shrink-0 place-items-center rounded-lg text-muted-foreground outline-none hover:bg-background/70 hover:text-foreground active:bg-background aria-disabled:cursor-default";
const errors = {
  "copy-failed": "Could not copy the code",
  "refresh-failed": "Could not generate a code"
};
function RelayCode({
  defaultValue,
  onRegenerate,
  className,
  ...props
}) {
  const reduced = useReducedMotion();
  const [code, setCode] = useState(defaultValue);
  const [step, setStep] = useState(null);
  const [feedback, setFeedback] = useState("idle");
  const [pending, setPending] = useState(null);
  const [turns, setTurns] = useState(0);
  const operation = useRef(null);
  const isRevealing = step !== null;
  const isScrambling = isRevealing && !reduced;
  const isBusy = pending !== null || isScrambling;
  const copied = feedback === "copied";
  const transition = reduced ? DURATION_INSTANT : SPRING_DEFAULT;
  useEffect(
    () => () => {
      operation.current = null;
    },
    []
  );
  useEffect(() => {
    if (!isRevealing) {
      return;
    }
    const start = performance.now();
    const timer = window.setInterval(() => {
      const elapsed = Math.floor((performance.now() - start) / TICK_MS);
      setStep(elapsed >= REVEAL_STEPS ? null : elapsed);
    }, TICK_MS);
    return () => window.clearInterval(timer);
  }, [isRevealing]);
  useEffect(() => {
    if (feedback === "idle") {
      return;
    }
    const timer = window.setTimeout(
      () => setFeedback("idle"),
      feedbackDuration
    );
    return () => window.clearTimeout(timer);
  }, [feedback]);
  async function regenerate() {
    if (isBusy || operation.current) {
      return;
    }
    const job = /* @__PURE__ */ Symbol("refresh");
    operation.current = job;
    setFeedback("idle");
    setPending("refresh");
    setTurns((value) => value + 1);
    try {
      const next = await onRegenerate(code);
      if (operation.current === job) {
        setCode(next);
        setStep(reduced || next === code ? null : 0);
      }
    } catch {
      if (operation.current === job) {
        setFeedback("refresh-failed");
      }
    } finally {
      if (operation.current === job) {
        operation.current = null;
        setPending(null);
      }
    }
  }
  async function copy() {
    if (isBusy || copied || operation.current) {
      return;
    }
    const job = /* @__PURE__ */ Symbol("copy");
    operation.current = job;
    setFeedback("idle");
    setPending("copy");
    try {
      await navigator.clipboard.writeText(code);
      if (operation.current === job) {
        setFeedback("copied");
      }
    } catch {
      if (operation.current === job) {
        setFeedback("copy-failed");
      }
    } finally {
      if (operation.current === job) {
        operation.current = null;
        setPending(null);
      }
    }
  }
  const glyphs = getCodeFrame(code, isScrambling ? step : null);
  const copyLabel = copied ? "Copied" : "Copy code";
  const error = errors[feedback];
  let announcement = isScrambling ? "" : `Code: ${code}`;
  if (pending === "refresh") {
    announcement = "Generating a new code";
  } else if (copied) {
    announcement = "Code copied";
  }
  return <div
    {...props}
    className={cn("relative inline-flex max-w-full", className)}
  >
      <motion.div
    className="isolate flex min-w-0 items-center gap-0.5 p-1.5 sm:gap-1"
    layout={!reduced}
    transition={transition}
  >
        <motion.span
    aria-hidden="true"
    className="absolute inset-0 -z-10 bg-primary"
    layout={!reduced}
    style={{ borderRadius: "var(--radius-2xl)" }}
    transition={transition}
  />
        <motion.code
    aria-hidden={isScrambling || void 0}
    className="min-w-0 select-all truncate py-1 ps-2 pe-1 font-medium font-mono text-lg text-primary-foreground tracking-widest sm:px-3 sm:text-xl"
    layout={reduced ? false : "position"}
    title={isScrambling ? void 0 : code}
    transition={transition}
  >
          {glyphs.locked}
          {isScrambling ? <span className="text-primary-foreground/60">
              {glyphs.shifting}
            </span> : null}
        </motion.code>
        <motion.button
    aria-disabled={isBusy}
    aria-label="Regenerate code"
    className={controlClass}
    layout={reduced ? false : "position"}
    onClick={regenerate}
    transition={transition}
    type="button"
  >
          <motion.span
    animate={{ rotate: reduced ? 0 : turns * 360 }}
    className="inline-flex"
    initial={false}
    transition={reduced ? DURATION_INSTANT : iconTransition}
  >
            <RotateCw aria-hidden="true" size={16} />
          </motion.span>
        </motion.button>
        <motion.button
    aria-disabled={isBusy || copied}
    aria-label={copyLabel}
    className={cn(
      controlClass,
      "flex w-auto min-w-11 items-center justify-center gap-1.5 px-2.5 text-xs",
      copied && "text-primary-foreground"
    )}
    layout={reduced ? false : "position"}
    onClick={copy}
    transition={transition}
    type="button"
  >
          {copied ? <motion.span
    animate={{ opacity: 1, x: 0 }}
    className="inline-flex items-center gap-1.5"
    initial={reduced ? false : { opacity: 0, x: 3 }}
    transition={reduced ? DURATION_INSTANT : iconTransition}
  >
              Copied <Check aria-hidden="true" size={14} />
            </motion.span> : <Copy aria-hidden="true" size={16} />}
        </motion.button>
      </motion.div>
      <p className="sr-only" role="status">
        {error ?? announcement}
      </p>
      {error !== void 0 && <p
    aria-hidden="true"
    className="absolute inset-x-0 top-full mt-2 text-center text-destructive-ink text-xs"
  >
          {error}
        </p>}
    </div>;
}
export {
  RelayCode as default
};
