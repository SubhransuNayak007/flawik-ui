"use client";
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
function useLockBody(locked) {
  useEffect(() => {
    if (!locked || typeof document === "undefined") return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [locked]);
}
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mql.matches);
    const onChange = (e) => setReduced(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return reduced;
}
import { SplitRevealContext, SplitRevealInternalContext } from "./context";
import { executeTask } from "./execute-task";
function SplitRevealRoot({
  children,
  progress: controlledProgress,
  ready: controlledReady,
  backgroundColor = "hsl(var(--background))",
  foregroundColor = "hsl(var(--foreground))",
  revealDuration = 0.85,
  progressFadeMs = 280,
  holdMs = 240,
  zIndex = 100,
  lockScroll = true,
  onComplete
}) {
  const reduceMotion = usePrefersReducedMotion();
  const onCompleteRef = useRef(onComplete);
  const phaseRef = useRef("loading");
  const tasksRef = useRef(/* @__PURE__ */ new Map());
  const bootstrappedRef = useRef(false);
  const controlledProgressRef = useRef(controlledProgress);
  const controlledReadyRef = useRef(controlledReady);
  controlledProgressRef.current = controlledProgress;
  controlledReadyRef.current = controlledReady;
  const maybeRevealRef = useRef(null);
  const [bootstrapEpoch, setBootstrapEpoch] = useState(0);
  const requestBootstrap = useCallback(() => {
    if (phaseRef.current === "done") {
      return;
    }
    setBootstrapEpoch((epoch) => epoch + 1);
  }, []);
  const preloadReducer = (state, action) => {
    switch (action.type) {
      case "reset":
        if (state.phase === "done") {
          return state;
        }
        return { phase: "loading", loaded: 0, total: action.total };
      case "progress":
        if (state.phase === "done") {
          return state;
        }
        return { ...state, loaded: action.loaded, total: action.total };
      case "phase":
        return { ...state, phase: action.phase };
      default:
        return state;
    }
  };
  const [preload, dispatchPreload] = useReducer(preloadReducer, {
    phase: "loading",
    loaded: 0,
    total: 0
  });
  const { phase, loaded, total } = preload;
  phaseRef.current = phase;
  const progressPercent = total === 0 ? 100 : Math.round(loaded / total * 100);
  const isActive = phase !== "done";
  const readyControlled = controlledReady !== void 0;
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);
  useEffect(() => {
    if (controlledProgress === void 0) {
      return;
    }
    if (phaseRef.current === "done") {
      return;
    }
    dispatchPreload({
      type: "progress",
      loaded: controlledProgress.loaded,
      total: controlledProgress.total
    });
  }, [controlledProgress]);
  const registerTask = useCallback(
    (id, task) => {
      const isNew = !tasksRef.current.has(id);
      tasksRef.current.set(id, task);
      if (isNew && phaseRef.current === "loading" && bootstrappedRef.current) {
        requestBootstrap();
      }
      return () => {
        tasksRef.current.delete(id);
      };
    },
    [requestBootstrap]
  );
  const bootstrapRef = useRef(null);
  useEffect(() => {
    if (phaseRef.current === "done") {
      return;
    }
    let runId = 0;
    let fadeTimer;
    let revealTimer;
    let doneTimer;
    let abortController;
    let tasksDone = false;
    const clearTimers = () => {
      if (fadeTimer !== void 0) {
        window.clearTimeout(fadeTimer);
        fadeTimer = void 0;
      }
      if (revealTimer !== void 0) {
        window.clearTimeout(revealTimer);
        revealTimer = void 0;
      }
      if (doneTimer !== void 0) {
        window.clearTimeout(doneTimer);
        doneTimer = void 0;
      }
    };
    const finish = (currentRun) => {
      if (currentRun !== runId) {
        return;
      }
      onCompleteRef.current?.();
      dispatchPreload({ type: "phase", phase: "done" });
    };
    const startReveal = (currentRun) => {
      if (phaseRef.current !== "loading") {
        return;
      }
      if (reduceMotion) {
        finish(currentRun);
        return;
      }
      dispatchPreload({ type: "phase", phase: "fade-ui" });
      revealTimer = window.setTimeout(() => {
        if (currentRun !== runId) {
          return;
        }
        dispatchPreload({ type: "phase", phase: "reveal" });
        doneTimer = window.setTimeout(() => finish(currentRun), revealDuration * 1e3);
      }, progressFadeMs);
    };
    const scheduleReveal = (currentRun) => {
      if (fadeTimer !== void 0) {
        return;
      }
      fadeTimer = window.setTimeout(() => startReveal(currentRun), holdMs);
    };
    const maybeReveal = (currentRun) => {
      const hasTasks = tasksRef.current.size > 0;
      const tasksReady = !hasTasks || tasksDone;
      const readyOk = !readyControlled || controlledReadyRef.current === true;
      if (!tasksReady || !readyOk) {
        return;
      }
      if (!hasTasks && !readyControlled) {
        return;
      }
      scheduleReveal(currentRun);
    };
    const bootstrap = () => {
      runId += 1;
      const currentRun = runId;
      maybeRevealRef.current = () => maybeReveal(currentRun);
      clearTimers();
      abortController?.abort();
      abortController = new AbortController();
      const signal = abortController.signal;
      tasksDone = false;
      const tasks = [...tasksRef.current.values()];
      const hasTasks = tasks.length > 0;
      if (!hasTasks) {
        const progress = controlledProgressRef.current;
        const nextTotal = progress?.total ?? 0;
        const nextLoaded = progress?.loaded ?? 0;
        dispatchPreload({ type: "reset", total: nextTotal });
        if (progress !== void 0) {
          dispatchPreload({
            type: "progress",
            loaded: nextLoaded,
            total: nextTotal
          });
        }
        maybeReveal(currentRun);
        return;
      }
      dispatchPreload({ type: "reset", total: 0 });
      const report = (next) => {
        if (currentRun !== runId || abortController?.signal.aborted) {
          return;
        }
        dispatchPreload({ type: "progress", loaded: next.loaded, total: next.total });
      };
      Promise.allSettled(tasks.map((task) => executeTask(task, report, signal))).then(() => {
        if (currentRun !== runId || signal.aborted) {
          return;
        }
        tasksDone = true;
        maybeReveal(currentRun);
      });
    };
    bootstrapRef.current = bootstrap;
    bootstrappedRef.current = true;
    bootstrap();
    return () => {
      runId += 1;
      bootstrappedRef.current = false;
      maybeRevealRef.current = null;
      clearTimers();
      abortController?.abort();
      bootstrapRef.current = null;
    };
  }, [holdMs, progressFadeMs, readyControlled, reduceMotion, revealDuration]);
  useEffect(() => {
    if (!readyControlled || controlledReady !== true) {
      return;
    }
    maybeRevealRef.current?.();
  }, [controlledReady, readyControlled]);
  useEffect(() => {
    if (bootstrapEpoch === 0) {
      return;
    }
    bootstrapRef.current?.();
  }, [bootstrapEpoch]);
  useEffect(() => {
    const restartFromCache = () => {
      if (phaseRef.current === "done") {
        return;
      }
      dispatchPreload({ type: "reset", total: 0 });
      requestBootstrap();
    };
    const onPageShow = (event) => {
      if (event.persisted) {
        restartFromCache();
      }
    };
    const onResume = () => {
      restartFromCache();
    };
    window.addEventListener("pageshow", onPageShow);
    document.addEventListener("resume", onResume);
    return () => {
      window.removeEventListener("pageshow", onPageShow);
      document.removeEventListener("resume", onResume);
    };
  }, [requestBootstrap]);
  useLockBody(lockScroll && isActive);
  const contextValue = useMemo(
    () => ({
      phase,
      progress: progressPercent,
      loaded,
      total,
      backgroundColor,
      foregroundColor,
      revealDuration,
      progressFadeMs,
      zIndex,
      isActive
    }),
    [
      backgroundColor,
      foregroundColor,
      isActive,
      loaded,
      phase,
      progressPercent,
      progressFadeMs,
      revealDuration,
      total,
      zIndex
    ]
  );
  const internalValue = useMemo(
    () => ({ registerTask }),
    [registerTask]
  );
  if (!isActive) {
    return null;
  }
  return <SplitRevealContext value={contextValue}>
      <SplitRevealInternalContext value={internalValue}>{children}</SplitRevealInternalContext>
    </SplitRevealContext>;
}
export {
  SplitRevealRoot
};
