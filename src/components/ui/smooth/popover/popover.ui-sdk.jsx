import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import {
  PopoverClose as PopoverPrimitiveClose,
  PopoverContent as PopoverPrimitivePopup,
  Popover as PopoverPrimitiveRoot,
  PopoverTrigger as PopoverPrimitiveTrigger
} from "@ui-sdk/react/popover";
import { motion, useReducedMotion } from "framer-motion";
import {
  isValidElement,
  useState
} from "react";
import {
  OVERLAY_ENTER,
  OVERLAY_ENTER_INITIAL,
  OVERLAY_EXIT,
  OVERLAY_TRANSITION
} from "../../smooth-lib/animation";
const POPUP_CLASS = "w-72 origin-[var(--transform-origin,center)] rounded-(--sui-panel-radius) border overlay-surface bg-popover p-4 text-popover-foreground outline-none";
const overlayMotion = (shouldReduceMotion) => ({
  animate: shouldReduceMotion ? { opacity: 1 } : { opacity: OVERLAY_ENTER.opacity, scale: OVERLAY_ENTER.scale },
  exit: shouldReduceMotion ? { opacity: 0, transition: { duration: 0 } } : {
    opacity: OVERLAY_EXIT.opacity,
    scale: OVERLAY_EXIT.scale,
    transition: { duration: 0.15 }
  },
  initial: shouldReduceMotion ? { opacity: 1 } : {
    opacity: OVERLAY_ENTER_INITIAL.opacity,
    scale: OVERLAY_ENTER_INITIAL.scale
  },
  transition: shouldReduceMotion ? { duration: 0 } : OVERLAY_TRANSITION
});
const renderTrigger = (Trigger, trigger) => {
  if (!trigger) {
    return null;
  }
  if (isValidElement(trigger)) {
    const element = trigger;
    return <Trigger render={element} />;
  }
  return <Trigger>{trigger}</Trigger>;
};
const PopoverTrigger = PopoverPrimitiveTrigger;
const PopoverClose = (props) => <PopoverPrimitiveClose {...props} />;
const PopoverRoot = ({
  ...props
}) => <PopoverPrimitiveRoot data-slot="popover" {...props} />;
const PopoverContent = ({
  className,
  side = "bottom",
  align = "center",
  sideOffset = 4,
  children
}) => {
  const shouldReduceMotion = useReducedMotion();
  const motionProps = overlayMotion(shouldReduceMotion);
  return <PopoverPrimitivePopup
    side={side}
    sideOffset={sideOffset}
    align={align}
    className={cn(POPUP_CLASS, className)}
    data-slot="popover-content"
    render={<motion.div
      animate={motionProps.animate}
      initial={motionProps.initial}
      transition={motionProps.transition}
    />}
  >
      {children}
    </PopoverPrimitivePopup>;
};
function Popover({
  open,
  onOpenChange,
  trigger,
  children,
  className,
  side = "bottom",
  align = "center",
  sideOffset = 4
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = open !== void 0;
  const isOpen = isControlled ? open : internalOpen;
  const handleOpenChange = (next) => {
    if (!isControlled) {
      setInternalOpen(next);
    }
    onOpenChange?.(next);
  };
  return <PopoverPrimitiveRoot onOpenChange={handleOpenChange} open={isOpen}>
      {renderTrigger(PopoverPrimitiveTrigger, trigger)}
      <PopoverContent
    align={align}
    className={className}
    side={side}
    sideOffset={sideOffset}
  >
        {children}
      </PopoverContent>
    </PopoverPrimitiveRoot>;
}
export {
  PopoverClose,
  PopoverContent,
  PopoverRoot,
  PopoverTrigger,
  Popover as default
};
