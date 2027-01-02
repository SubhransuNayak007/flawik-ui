import React from "react";
"use client";
import UnlockFaceId from "./smooth/unlock-face-id";
import { useCallback, useEffect, useRef, useState } from "react";
import { DemoOptionButton, DemoOptionsPanel } from "./smooth-examples/demo-options";
const SCAN_DURATION = 1700;
const GLYPH_SIZE = 176;
function UnlockFaceIdDemo() {
  const [status, setStatus] = useState("idle");
  const timerRef = useRef(null);
  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);
  useEffect(() => clearTimer, [clearTimer]);
  const runScan = useCallback(
    (outcome) => {
      clearTimer();
      setStatus("scanning");
      timerRef.current = setTimeout(() => {
        setStatus(outcome);
      }, SCAN_DURATION);
    },
    [clearTimer]
  );
  const handleScan = useCallback(() => {
    if (status === "error") {
      clearTimer();
      setStatus("idle");
      return;
    }
    runScan("success");
  }, [clearTimer, runScan, status]);
  const handleReplay = useCallback(() => {
    clearTimer();
    setStatus("idle");
  }, [clearTimer]);
  return <div className="flex h-[26rem] w-full flex-col items-center justify-center gap-10 px-6">
      <UnlockFaceId
    errorMessage="Face not recognized. Tap to try again."
    label={status === "error" ? "Retry Face ID scan" : "Scan your face to unlock"}
    onScan={handleScan}
    size={GLYPH_SIZE}
    status={status}
  />

      <DemoOptionsPanel>
        <DemoOptionButton onClick={handleReplay}>Reset scan</DemoOptionButton>
        <DemoOptionButton onClick={() => runScan("error")}>
          Simulate failure
        </DemoOptionButton>
      </DemoOptionsPanel>
    </div>;
}
export {
  UnlockFaceIdDemo as default
};
