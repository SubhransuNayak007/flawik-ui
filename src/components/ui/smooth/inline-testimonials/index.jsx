import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { Star } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Fragment,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from "react";
import { useOutsidePress } from "../../smooth-hooks/use-outside-press";
import { DURATION_INSTANT, EASE_OUT } from "../../smooth-lib/animation";
const TOKEN_PATTERN = /\{\{([\w-]+)\}\}/g;
const DEFAULT_AVATAR_SIZE = 22;
const CARD_AVATAR_MULTIPLIER = 2;
const CARD_WIDTH_PX = 288;
const EDGE_PADDING_PX = 8;
const CARD_GAP_PX = 8;
const ENTER_OFFSET_PX = 10;
const CLOSE_DELAY_MS = 140;
const STAR_COUNT = 5;
const POPOVER_ENTER = { bounce: 0.08, duration: 0.3, type: "spring" };
const EXIT_TRANSITION = { duration: 0.15, ease: EASE_OUT };
const parseSegments = (text) => {
  const segments = [];
  let lastIndex = 0;
  for (const match of text.matchAll(TOKEN_PATTERN)) {
    const [full, id] = match;
    const index = match.index ?? 0;
    if (index > lastIndex) {
      segments.push({ type: "text", value: text.slice(lastIndex, index) });
    }
    segments.push({ id, type: "token" });
    lastIndex = index + full.length;
  }
  if (lastIndex < text.length) {
    segments.push({ type: "text", value: text.slice(lastIndex) });
  }
  return segments;
};
const useHoverDevice = () => {
  const [isHoverDevice, setIsHoverDevice] = useState(false);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    setIsHoverDevice(mediaQuery.matches);
    const handleChange = (event) => {
      setIsHoverDevice(event.matches);
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);
  return isHoverDevice;
};
const QuoteCard = ({
  avatarSize,
  cardId,
  testimonial
}) => <div
  className="overlay-surface rounded-(--sui-panel-radius) border border-border bg-popover p-4 text-left text-popover-foreground"
  id={cardId}
>
    <div className="flex items-center gap-3">
      <img
  alt=""
  className="shrink-0 rounded-full object-cover"
  height={avatarSize * CARD_AVATAR_MULTIPLIER}
  src={testimonial.avatar}
  width={avatarSize * CARD_AVATAR_MULTIPLIER}
/>
      <div className="min-w-0">
        <p className="truncate font-semibold text-foreground text-sm">
          {testimonial.name}
        </p>
        <p className="truncate text-muted-foreground text-xs">
          {testimonial.role}
        </p>
      </div>
    </div>
    <blockquote className="mt-3 text-foreground/80 text-sm leading-relaxed">
      {testimonial.quote}
    </blockquote>
    {testimonial.rating ? <div
  aria-label={`Rated ${testimonial.rating} out of 5`}
  className="mt-3 flex items-center gap-0.5"
>
        {Array.from({ length: STAR_COUNT }, (_, slot) => slot).map(
  (position) => {
    const filled = position < Math.round(testimonial.rating ?? 0);
    return <Star
      aria-hidden="true"
      className={cn(
        "size-3.5",
        // Neutral: the one accent in this component is the open
        // trigger's underline, and a row of pink stars would outrank it.
        filled ? "fill-foreground/75 text-foreground/75" : "fill-transparent text-foreground/20"
      )}
      key={`${cardId}-star-${position}`}
    />;
  }
)}
      </div> : null}
  </div>;
const InlineTestimonials = ({
  text,
  testimonials,
  avatarSize = DEFAULT_AVATAR_SIZE,
  openId,
  onOpenChange,
  className
}) => {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const isHoverDevice = useHoverDevice();
  const [internalOpenId, setInternalOpenId] = useState(null);
  const [position, setPosition] = useState(null);
  const [cardHeight, setCardHeight] = useState(0);
  const containerRef = useRef(null);
  const cardRef = useRef(null);
  const triggerRefs = useRef(/* @__PURE__ */ new Map());
  const closeTimerRef = useRef(null);
  const isControlled = openId !== void 0;
  const activeOpenId = isControlled ? openId : internalOpenId;
  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);
  useEffect(() => clearCloseTimer, [clearCloseTimer]);
  const commitOpenId = useCallback(
    (id) => {
      if (!isControlled) {
        setInternalOpenId(id);
      }
      onOpenChange?.(id);
    },
    [isControlled, onOpenChange]
  );
  const open = useCallback(
    (id) => {
      clearCloseTimer();
      commitOpenId(id);
    },
    [clearCloseTimer, commitOpenId]
  );
  const close = useCallback(() => {
    clearCloseTimer();
    commitOpenId(null);
  }, [clearCloseTimer, commitOpenId]);
  useOutsidePress(containerRef, Boolean(activeOpenId), close);
  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      commitOpenId(null);
    }, CLOSE_DELAY_MS);
  }, [clearCloseTimer, commitOpenId]);
  const measure = useCallback((id) => {
    const container = containerRef.current;
    const trigger = triggerRefs.current.get(id);
    if (!(container && trigger)) {
      return;
    }
    const containerRect = container.getBoundingClientRect();
    const triggerRect = trigger.getBoundingClientRect();
    const width = Math.min(
      CARD_WIDTH_PX,
      Math.max(containerRect.width - EDGE_PADDING_PX * 2, 0)
    );
    const center = triggerRect.left - containerRect.left + triggerRect.width / 2;
    const maxLeft = Math.max(
      containerRect.width - width - EDGE_PADDING_PX,
      EDGE_PADDING_PX
    );
    const left = Math.min(
      Math.max(center - width / 2, EDGE_PADDING_PX),
      maxLeft
    );
    setPosition({
      left,
      originX: center - left,
      // Vertical room is measured against the viewport, not the paragraph:
      // the paragraph is only a few lines tall, so the card would always
      // "not fit" and never get the chance to sit below its trigger.
      spaceAbove: triggerRect.top,
      spaceBelow: window.innerHeight - triggerRect.bottom,
      triggerBottom: triggerRect.bottom - containerRect.top,
      triggerTop: triggerRect.top - containerRect.top,
      width
    });
  }, []);
  useLayoutEffect(() => {
    if (!activeOpenId) {
      return;
    }
    measure(activeOpenId);
    const remeasure = () => measure(activeOpenId);
    window.addEventListener("resize", remeasure);
    window.addEventListener("scroll", remeasure, true);
    return () => {
      window.removeEventListener("resize", remeasure);
      window.removeEventListener("scroll", remeasure, true);
    };
  }, [activeOpenId, measure]);
  useLayoutEffect(() => {
    const node = cardRef.current;
    if (!(node && activeOpenId && position?.width)) {
      return;
    }
    const updateHeight = () => setCardHeight(node.offsetHeight);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(node);
    return () => observer.disconnect();
  }, [activeOpenId, position?.width]);
  useEffect(() => {
    if (!activeOpenId) {
      return;
    }
    const handleKeyDown = (event) => {
      if (event.key !== "Escape") {
        return;
      }
      const trigger = triggerRefs.current.get(activeOpenId);
      close();
      trigger?.focus();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeOpenId, close]);
  const handleContainerBlur = (event) => {
    const next = event.relatedTarget;
    if (next && containerRef.current?.contains(next)) {
      return;
    }
    close();
  };
  const handleTriggerFocus = (event, id) => {
    if (event.currentTarget.matches(":focus-visible")) {
      open(id);
    }
  };
  const testimonialsById = new Map(
    testimonials.map((entry) => [entry.id, entry])
  );
  const segments = parseSegments(text);
  const activeTestimonial = activeOpenId ? testimonialsById.get(activeOpenId) : void 0;
  const requiredSpace = cardHeight + EDGE_PADDING_PX;
  const flipUp = Boolean(
    position && cardHeight > 0 && position.spaceBelow < requiredSpace && position.spaceAbove >= requiredSpace
  );
  const enterOffset = flipUp ? ENTER_OFFSET_PX : -ENTER_OFFSET_PX;
  return <div
    className={cn("relative text-foreground/90 leading-relaxed", className)}
    onBlur={handleContainerBlur}
    ref={containerRef}
  >
      <p>
        {segments.map((segment, pos) => ({
    id: segment.type === "text" ? `text-${pos}-${segment.value.slice(0, 8)}` : segment.id,
    segment
  })).map(({ id, segment }) => {
    if (segment.type === "text") {
      return <Fragment key={id}>{segment.value}</Fragment>;
    }
    const testimonial = testimonialsById.get(segment.id);
    if (!testimonial) {
      return null;
    }
    const isOpen = activeOpenId === testimonial.id;
    const cardId = `inline-testimonial-${testimonial.id}`;
    return <button
      aria-controls={cardId}
      aria-expanded={isOpen}
      className="group focus-ring relative mx-[0.12em] inline-flex cursor-pointer items-center gap-[0.32em] rounded-sm align-middle font-medium text-foreground outline-none pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:top-1/2 pointer-coarse:after:h-(--sui-control) pointer-coarse:after:-translate-y-1/2"
      key={segment.id}
      onClick={() => isOpen ? close() : open(testimonial.id)}
      onFocus={(event) => handleTriggerFocus(event, testimonial.id)}
      onMouseEnter={() => {
        if (isHoverDevice) {
          open(testimonial.id);
        }
      }}
      onMouseLeave={() => {
        if (isHoverDevice) {
          scheduleClose();
        }
      }}
      ref={(node) => {
        if (node) {
          triggerRefs.current.set(testimonial.id, node);
        } else {
          triggerRefs.current.delete(testimonial.id);
        }
      }}
      type="button"
    >
                <img
      alt=""
      className={cn(
        "shrink-0 rounded-full object-cover ring-1 transition-[box-shadow] duration-150 ease-out",
        isOpen ? "ring-brand/60" : "ring-foreground/15"
      )}
      height={avatarSize}
      src={testimonial.avatar}
      width={avatarSize}
    />
                <span
      className={cn(
        // leading-none keeps the rule tight under the name: without
        // it the span inherits the paragraph's line-height and the
        // underline drops to the bottom of the whole line box.
        "border-b-[1.5px] pb-[0.08em] leading-none transition-colors duration-150 ease-out",
        isOpen ? "border-brand" : "border-foreground/25 group-hover:border-foreground/50"
      )}
    >
                  {testimonial.name}
                </span>
              </button>;
  })}
      </p>
      <AnimatePresence>
        {activeTestimonial && position ? (
    // AnimatePresence drives exits through motion children of its own, so
    // the positioned wrapper IS the animated element. Its padding is the
    // gap AND a hover bridge: it keeps the pointer inside the card's
    // hover region on its way over from the trigger.
    <motion.div
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className={cn("absolute z-20", flipUp ? "pb-2" : "pt-2")}
      data-inline-quote=""
      exit={shouldReduceMotion ? { opacity: 0, transition: DURATION_INSTANT } : {
        opacity: 0,
        scale: 0.97,
        transition: EXIT_TRANSITION,
        y: enterOffset
      }}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: enterOffset }}
      key="inline-testimonial-popover"
      onMouseEnter={clearCloseTimer}
      onMouseLeave={scheduleClose}
      ref={cardRef}
      style={{
        left: position.left,
        top: flipUp ? position.triggerTop - cardHeight : position.triggerBottom,
        // Scale from the trigger's centre, at the card's own edge rather
        // than the bridge padding's.
        transformOrigin: `${position.originX}px ${flipUp ? `${cardHeight - CARD_GAP_PX}px` : `${CARD_GAP_PX}px`}`,
        width: position.width
      }}
      transition={shouldReduceMotion ? DURATION_INSTANT : POPOVER_ENTER}
    >
            <motion.div
      animate={{ opacity: 1, y: 0 }}
      initial={shouldReduceMotion ? false : { opacity: 0, y: enterOffset * 0.4 }}
      key={activeTestimonial.id}
      transition={shouldReduceMotion ? DURATION_INSTANT : { duration: 0.2, ease: EASE_OUT }}
    >
              <QuoteCard
      avatarSize={avatarSize}
      cardId={`inline-testimonial-${activeTestimonial.id}`}
      testimonial={activeTestimonial}
    />
            </motion.div>
          </motion.div>
  ) : null}
      </AnimatePresence>
    </div>;
};
var stdin_default = InlineTestimonials;
export {
  stdin_default as default
};
