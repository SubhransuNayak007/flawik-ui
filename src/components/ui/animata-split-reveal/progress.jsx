"use client";
import { useSplitReveal } from "./context";
import { SplitRevealProgressCount } from "./progress-count";
import { SplitRevealProgressSlot } from "./progress-slot";
import { SplitRevealProgressTrack } from "./progress-track";
function SplitRevealProgress({
  className,
  children,
  ...props
}) {
  const { phase, progress, loaded, total, foregroundColor } = useSplitReveal();
  const content = typeof children === "function" ? children({ progress, loaded, total, phase }) : children ?? <>
            <SplitRevealProgressTrack progress={progress} foregroundColor={foregroundColor} />
            <SplitRevealProgressCount
    loaded={loaded}
    total={total}
    foregroundColor={foregroundColor}
  />
          </>;
  return <SplitRevealProgressSlot className={className} {...props}>
      {content}
    </SplitRevealProgressSlot>;
}
export {
  SplitRevealProgress
};
