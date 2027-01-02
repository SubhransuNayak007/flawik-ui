"use client";
import { useCallback, useMemo } from "react";
import { preloadImages } from "./preload-images";
import { SplitRevealTask } from "./task";
function SplitRevealImages({ urls }) {
  const uniqueUrls = useMemo(() => [...new Set(urls.filter(Boolean))], [urls]);
  const run = useCallback(
    ({ report, signal }) => {
      if (signal.aborted) {
        return Promise.resolve();
      }
      return preloadImages(uniqueUrls, (next) => {
        if (!signal.aborted) {
          report(next);
        }
      });
    },
    [uniqueUrls]
  );
  return <SplitRevealTask run={run} />;
}
export {
  SplitRevealImages
};
