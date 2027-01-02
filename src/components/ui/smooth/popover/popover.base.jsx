import React from "react";
"use client";
import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { cn } from "../../smooth-lib/utils";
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
const POPUP_CLASS = "w-72 origin-[var(--transform-origin)] rounded-(--sui-panel-radius) border overlay-surface bg-popover p-4 text-popover-foreground outline-none";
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
    const nativeButton = typeof element.type === "string" ? element.type === "button" : true;
    return <Trigger nativeButton={nativeButton} render={element} />;
  }
  return <Trigger>{trigger}</Trigger>;
};
const PopoverTrigger = PopoverPrimitive.Trigger;
const PopoverClose = PopoverPrimitive.Close;
const PopoverRoot = ({
  ...props
}) => <PopoverPrimitive.Root data-slot="popover" {...props} />;
const PopoverContent = ({
  className,
  side = "bottom",
  align = "center",
  sideOffset = 4,
  children
}) => {
  const shouldReduceMotion = useReducedMotion();
  const motionProps = overlayMotion(shouldReduceMotion);
  return <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
    align={align}
    className="z-50 outline-none"
    data-slot="popover-positioner"
    side={side}
    sideOffset={sideOffset}
  >
        <PopoverPrimitive.Popup
    className={cn(POPUP_CLASS, className)}
    data-slot="popover-content"
    render={<motion.div
      animate={motionProps.animate}
      initial={motionProps.initial}
      transition={motionProps.transition}
    />}
  >
          {children}
        </PopoverPrimitive.Popup>
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>;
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
  return <PopoverPrimitive.Root onOpenChange={handleOpenChange} open={isOpen}>
      {renderTrigger(PopoverPrimitive.Trigger, trigger)}
      <PopoverContent
    align={align}
    className={className}
    side={side}
    sideOffset={sideOffset}
  >
        {children}
      </PopoverContent>
    </PopoverPrimitive.Root>;
}
export {
  PopoverClose,
  PopoverContent,
  PopoverRoot,
  PopoverTrigger,
  Popover as default
};
