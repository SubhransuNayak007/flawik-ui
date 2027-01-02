// Adapted from Lightswind UI (https://github.com/codingstella/Lightswind-UI-Library, MIT)
import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useVelocity, useSpring } from "framer-motion";
import { cn } from "./lw/cn";

interface ScrollVideoPlayerProps {
  videoSrc?: string; // Video source URL to scrub (e.g. fashion model rotating)
  containerHeight?: string; // Scroll height spacer (e.g. "300%" or "300vh")
  internalScroll?: boolean; // Toggle between self-contained box scroll and page scroll
  scrollEase?: number; // Easing factor (0.05 to 1.0) for smooth scrub playback
  blurIntensity?: number; // Maximum blur in pixels during rapid scroll
  className?: string;
}

export default function ScrollVideoPlayer({
  videoSrc = "https://videos.pexels.com/video-files/3209828/3209828-hd_1920_1080_25fps.mp4",
  containerHeight,
  internalScroll = false,
  scrollEase = 0.15,
  blurIntensity = 12,
  className,
}: ScrollVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollProgressRef = useRef(0);

  // Determine standard height based on scroll mode
  const finalHeight = containerHeight || (internalScroll ? "300%" : "300vh");

  // Track scrolling using Framer Motion
  const { scrollYProgress } = useScroll({
    container: internalScroll ? scrollContainerRef : undefined,
    target: internalScroll ? undefined : containerRef,
    offset: internalScroll ? undefined : ["start start", "end end"],
  });

  // Calculate scrolling velocity for the blur transition
  const scrollVelocity = useVelocity(scrollYProgress);
  const velocitySpring = useSpring(scrollVelocity, { damping: 20, stiffness: 120 });

  // Transform velocity to blur amount
  const dynamicBlur = useTransform(velocitySpring, [-3, 0, 3], [blurIntensity, 0, blurIntensity]);

  // Simulated sticky translation to support overflow-hidden containers during page scroll
  const heightVal = parseInt(finalHeight) || 300;
  const stickDistance = Math.max(0, heightVal - 100);
  const scrollYTransform = useTransform(scrollYProgress, [0, 1], [0, stickDistance]);
  const y = useTransform(scrollYTransform, (latest) => {
    if (internalScroll) return "0px";
    return `${latest}vh`;
  });

  // Synchronize local scroll state for target video frame
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      setScrollProgress(latest);
      scrollProgressRef.current = latest;
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Butter-smooth non-blocking video currentTime scrubbing seek queue
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let isSeeking = false;
    let pendingTime: number | null = null;
    let currentProgress = scrollProgressRef.current;
    let rafId: number;

    const performSeek = (time: number) => {
      if (isSeeking) {
        pendingTime = time;
      } else {
        isSeeking = true;
        video.currentTime = time;
      }
    };

    const handleSeeked = () => {
      isSeeking = false;
      if (pendingTime !== null) {
        const nextTime = pendingTime;
        pendingTime = null;
        performSeek(nextTime);
      }
    };

    video.addEventListener("seeked", handleSeeked);

    const updateLoop = () => {
      if (video.duration && !isNaN(video.duration)) {
        const targetProgress = scrollProgressRef.current;
        const diff = targetProgress - currentProgress;

        // Easing interpolation for smooth transitions
        if (Math.abs(diff) > 0.0001) {
          currentProgress += diff * scrollEase;
          const clampedProgress = Math.max(0, Math.min(currentProgress, 1));
          const targetTime = clampedProgress * video.duration;
          performSeek(targetTime);
        }
      }
      rafId = requestAnimationFrame(updateLoop);
    };

    rafId = requestAnimationFrame(updateLoop);

    return () => {
      cancelAnimationFrame(rafId);
      video.removeEventListener("seeked", handleSeeked);
    };
  }, [scrollEase]);

  // Set initial video frame on load
  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  };

  // Synchronize mouse wheel scrolling for smooth inline playback
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || !internalScroll) return;

    const handleWheel = (e: WheelEvent) => {
      const isAtTop = container.scrollTop <= 2;
      const isAtBottom = container.scrollTop + container.clientHeight >= container.scrollHeight - 5;

      // Intercept and scroll container
      if ((e.deltaY > 0 && !isAtBottom) || (e.deltaY < 0 && !isAtTop)) {
        e.preventDefault();
        container.scrollTop += e.deltaY;
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      container.removeEventListener("wheel", handleWheel);
    };
  }, [internalScroll]);

  const renderContent = () => {
    return (
      <div className="relative w-full h-full overflow-hidden flex items-center justify-center bg-black">
        {/* Cinematic Blur Canvas Wrapper */}
        <motion.div
          style={{
            filter: useTransform(dynamicBlur, (val) => `blur(${val}px)`),
          }}
          className="w-full h-full relative"
        >
          <video
            ref={videoRef}
            src={videoSrc}
            muted
            playsInline
            preload="auto"
            onLoadedMetadata={handleLoadedMetadata}
            className="w-full h-full object-cover grayscale contrast-[1.05] hover:grayscale-0 transition-all duration-700 pointer-events-none"
          />
        </motion.div>
      </div>
    );
  };

  return (
    <div
      ref={internalScroll ? undefined : containerRef}
      className={cn(
        internalScroll
          ? "relative w-full h-[600px] md:h-[650px] overflow-hidden rounded-2xl border border-zinc-800 bg-black shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
          : "relative w-full overflow-visible bg-background ",
        className
      )}
      style={internalScroll ? {} : { height: finalHeight }}
    >
      {internalScroll ? (
        <div
          ref={scrollContainerRef}
          className="w-full h-full overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden select-none absolute inset-0"
        >
          <div className="sticky top-0 left-0 w-full h-full flex flex-col items-center justify-center overflow-hidden bg-black z-10">
            {renderContent()}
          </div>
          <div style={{ height: finalHeight }} className="w-full pointer-events-none" />
        </div>
      ) : (
        <motion.div
          style={{ y }}
          className="absolute top-0 left-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black z-10"
        >
          {renderContent()}
        </motion.div>
      )}
    </div>
  );
}
