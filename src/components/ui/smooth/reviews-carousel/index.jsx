import React from "react";
"use client";
import SmoothButton from "../smooth-button";
import { cn } from "../../smooth-lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
const FRAME_OFFSET = -30;
const FRAMES_VISIBLE_LENGTH = 3;
function clamp(val, [min, max]) {
  return Math.min(Math.max(val, min), max);
}
function ReviewCard({
  review,
  index,
  activeIndex,
  totalCards
}) {
  const shouldReduceMotion = useHydrationSafeReducedMotion();
  const offsetIndex = index - activeIndex;
  const blur = activeIndex > index ? 2 : 0;
  const opacity = activeIndex > index ? 0 : 1;
  const scale = shouldReduceMotion ? 1 : clamp(1 - offsetIndex * 0.08, [0.08, 1.08]);
  const y = shouldReduceMotion ? 0 : clamp(offsetIndex * FRAME_OFFSET, [
    FRAME_OFFSET * FRAMES_VISIBLE_LENGTH,
    Number.POSITIVE_INFINITY
  ]);
  const isActive = index === activeIndex;
  return <motion.figure
    animate={{
      scale,
      transition: {
        damping: 20,
        duration: 0.25,
        mass: 0.5,
        stiffness: 250,
        type: "spring"
      },
      y
    }}
    className={cn(
      "absolute left-1/2 w-[calc(100%-2rem)] max-w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-foreground/10 bg-background/80 p-4 shadow-lg backdrop-blur-md sm:p-6"
    )}
    initial={false}
    style={{
      borderWidth: 1 / scale,
      filter: `blur(${blur}px)`,
      opacity,
      pointerEvents: isActive ? "auto" : "none",
      top: "50%",
      // Centrar verticalmente
      transitionDuration: shouldReduceMotion ? "0ms" : "250ms",
      transitionProperty: "opacity, filter",
      transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
      willChange: "opacity, filter, transform",
      zIndex: totalCards - index
    }}
  >
      <blockquote className="relative">
        <div className="absolute -top-1 -left-2 text-4xl text-foreground/10 leading-none dark:text-foreground/5">
          "
        </div>
        <p className="relative text-foreground/80 text-sm leading-relaxed">
          {review.body}
        </p>
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-2 border-foreground/5 border-t pt-4">
        <div className="flex flex-col">
          <span className="font-semibold text-foreground text-xs">
            {review.author}
          </span>
          <span className="text-muted-foreground text-xs">{review.title}</span>
        </div>
      </figcaption>
    </motion.figure>;
}
function NavigationButton({
  direction,
  onClick,
  disabled
}) {
  const Icon = direction === "prev" ? ChevronLeft : ChevronRight;
  return <SmoothButton
    aria-label={direction === "prev" ? "Previous review" : "Next review"}
    className="box-gen relative z-0 size-7 border-[0.5px] border-foreground/10 bg-background/50 backdrop-blur-sm disabled:opacity-30 dark:border-foreground/5 dark:bg-foreground/5"
    disabled={disabled}
    onClick={onClick}
    shape="pill"
    size="icon-sm"
    type="button"
    variant="ghost"
  >
      <Icon className="size-3.5 text-foreground/60" />
    </SmoothButton>;
}
function ReviewsCarousel({
  reviews,
  className = "",
  height = "300px",
  excludeIds = [],
  showIndicators = true,
  showNavigation = true,
  autoPlay = false,
  autoPlayInterval = 5e3
}) {
  const filteredReviews = useMemo(() => {
    if (excludeIds.length === 0) {
      return reviews;
    }
    const excludeSet = new Set(excludeIds);
    const reviewsLength = reviews.length;
    const results = [];
    for (let i = 0; i < reviewsLength; i++) {
      const review = reviews[i];
      if (!excludeSet.has(review.id)) {
        results.push(review);
      }
    }
    return results;
  }, [reviews, excludeIds]);
  const maxIndex = filteredReviews.length - 1;
  const [activeIndex, setActiveIndex] = useState(0);
  useEffect(() => {
    if (!autoPlay || maxIndex < 0) {
      return;
    }
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => {
        if (prevIndex >= maxIndex) {
          return 0;
        }
        return prevIndex + 1;
      });
    }, autoPlayInterval);
    return () => {
      clearInterval(interval);
    };
  }, [autoPlay, autoPlayInterval, maxIndex]);
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "ArrowLeft") {
        setActiveIndex((i) => clamp(i - 1, [0, maxIndex]));
      } else if (event.key === "ArrowRight") {
        setActiveIndex((i) => clamp(i + 1, [0, maxIndex]));
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [maxIndex]);
  const goToPrevious = () => {
    setActiveIndex((prevIndex) => {
      if (prevIndex > 0) {
        return prevIndex - 1;
      }
      return prevIndex;
    });
  };
  const goToNext = () => {
    setActiveIndex((prevIndex) => {
      const newIndex = prevIndex + 1;
      return newIndex <= maxIndex ? newIndex : prevIndex;
    });
  };
  if (filteredReviews.length === 0) {
    return null;
  }
  return <div
    className={cn("relative mx-auto w-full max-w-4xl", className)}
    style={{ height }}
  >
      {
    /* Stack of cards - using grid-stack pattern */
  }
      <div className="relative h-full w-full py-8 pointer-coarse:pb-16">
        <div className="grid h-full w-full place-items-center">
          {filteredReviews.map((review, index) => <ReviewCard
    activeIndex={activeIndex}
    index={index}
    key={review.id}
    review={review}
    totalCards={filteredReviews.length}
  />)}
        </div>
      </div>

      {
    /* Navigation buttons */
  }
      {showNavigation || showIndicators ? <div className="absolute bottom-4 pointer-coarse:bottom-1.5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2">
          {showNavigation ? <NavigationButton
    direction="prev"
    disabled={activeIndex <= 0}
    onClick={goToPrevious}
  /> : null}
          {showIndicators ? <div className="flex items-center">
              {filteredReviews.map((review, index) => <button
    aria-current={index === activeIndex ? "true" : void 0}
    aria-label={`Go to review ${index + 1}`}
    className={cn(
      "focus-ring relative flex pointer-coarse:size-(--sui-control) size-6 shrink-0 items-center justify-center rounded-full outline-none after:h-2 after:rounded-full after:transition-[width,background-color] after:duration-200 motion-reduce:after:transition-none",
      index === activeIndex ? "w-10 after:w-8 after:bg-brand" : "after:w-2 after:bg-brand/30 hover:after:bg-brand/50"
    )}
    key={review.id}
    onClick={() => {
      setActiveIndex(index);
    }}
    type="button"
  />)}
            </div> : null}
          {showNavigation ? <NavigationButton
    direction="next"
    disabled={activeIndex === maxIndex}
    onClick={goToNext}
  /> : null}
        </div> : null}
    </div>;
}
export {
  ReviewsCarousel as default
};
