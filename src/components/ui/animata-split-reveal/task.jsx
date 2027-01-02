"use client";
import { useEffect, useId } from "react";
import { useSplitRevealInternal } from "./context";
function SplitRevealTask({ run, generator }) {
  const id = useId();
  const { registerTask } = useSplitRevealInternal();
  useEffect(() => {
    const task = {
      run,
      generator
    };
    if (!task.run && !task.generator) {
      return;
    }
    return registerTask(id, task);
  }, [id, registerTask, run, generator]);
  return null;
}
export {
  SplitRevealTask
};
