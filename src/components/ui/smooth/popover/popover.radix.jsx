import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import * as PopoverPrimitive from "@radix-ui/react-popover";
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
const POPUP_CLASS = "z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-(--sui-panel-radius) border overlay-surface bg-popover p-4 text-popover-foreground outline-none";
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
const PopoverRoot = ({
  ...props
}) => <PopoverPrimitive.Root data-slot="popover" {...props} />;
const PopoverTrigger = ({
  ...props
}) => <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
const PopoverClose = ({
  ...props
}) => <PopoverPrimitive.Close data-slot="popover-close" {...props} />;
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
      <PopoverPrimitive.Content
    align={align}
    asChild
    data-slot="popover-content"
    side={side}
    sideOffset={sideOffset}
  >
        <motion.div
    animate={motionProps.animate}
    className={cn(POPUP_CLASS, className)}
    initial={motionProps.initial}
    transition={motionProps.transition}
  >
          {children}
        </motion.div>
      </PopoverPrimitive.Content>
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
  let triggerNode = null;
  if (trigger) {
    triggerNode = isValidElement(trigger) ? <PopoverTrigger asChild>{trigger}</PopoverTrigger> : <PopoverTrigger>{trigger}</PopoverTrigger>;
  }
  return <PopoverRoot onOpenChange={handleOpenChange} open={isOpen}>
      {triggerNode}
      <PopoverContent
    align={align}
    className={className}
    side={side}
    sideOffset={sideOffset}
  >
        {children}
      </PopoverContent>
    </PopoverRoot>;
}
export {
  PopoverClose,
  PopoverContent,
  PopoverRoot,
  PopoverTrigger,
  Popover as default
};
