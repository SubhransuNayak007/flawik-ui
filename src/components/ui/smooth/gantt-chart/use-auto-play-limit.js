"use client";
import * as React from "react";
const AUTO_PLAY_LIMIT_MS = 5e3;
function useAutoPlayLimit(active, restartKey = 0, limitMs = AUTO_PLAY_LIMIT_MS) {
  const [expired, setExpired] = React.useState(false);
  const [run, setRun] = React.useState({ active, limitMs, restartKey });
  if (!(Object.is(run.active, active) && Object.is(run.restartKey, restartKey) && Object.is(run.limitMs, limitMs))) {
    setRun({ active, limitMs, restartKey });
    setExpired(false);
  }
  React.useEffect(() => {
    if (!active) {
      return;
    }
    const id = window.setTimeout(() => setExpired(true), limitMs);
    return () => window.clearTimeout(id);
  }, [active, restartKey, limitMs]);
  return expired;
}
export {
  AUTO_PLAY_LIMIT_MS,
  useAutoPlayLimit
};
