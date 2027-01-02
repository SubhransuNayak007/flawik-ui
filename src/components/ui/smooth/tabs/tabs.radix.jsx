import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { motion } from "framer-motion";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import {
  createContext,
  useContext,
  useLayoutEffect,
  useState
} from "react";
import { DURATION, EASE_OUT } from "../../smooth-lib/animation";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
import {
  activeTabIndicatorStyle,
  TabsMeasureValueContext,
  useActiveTabIndicatorBox
} from "./use-active-tab-indicator";
const TabsVariantContext = createContext("underline");
const TabsActivationContext = createContext(null);
const listStyles = (variant) => cn(
  "relative flex min-w-0",
  variant === "underline" && "w-full gap-1 border-border border-b",
  variant === "pill" && "w-fit gap-1 rounded-full bg-foreground/10 p-1",
  variant === "segment" && "w-full gap-0 rounded-lg bg-foreground/10 p-1"
);
const tabStyles = (variant) => cn(
  "relative z-10 inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 px-4 font-medium text-sm outline-none",
  "text-muted-foreground transition-colors hover:text-foreground",
  "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "data-[disabled]:pointer-events-none data-[disabled]:text-muted-foreground data-[state=active]:text-foreground",
  variant === "underline" ? "min-h-(--sui-control) rounded-t-md" : "min-h-[calc(var(--sui-control)-0.5rem)] pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:top-1/2 pointer-coarse:after:h-(--sui-control) pointer-coarse:after:-translate-y-1/2",
  variant === "pill" && "rounded-full",
  variant === "segment" && "min-w-0 flex-1 rounded-md"
);
const indicatorStyles = (variant, reduceMotion) => cn(
  "pointer-events-none absolute top-0 left-0 z-0",
  reduceMotion ? "transition-none" : "transition-[transform,width,height] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
  variant === "underline" && "bg-brand",
  variant === "pill" && "rounded-full border border-foreground/15 bg-background shadow-sm dark:bg-foreground/15",
  variant === "segment" && "rounded-md border border-foreground/15 bg-background shadow-sm dark:bg-foreground/15"
);
const TabsRoot = ({
  className,
  value,
  defaultValue,
  onValueChange,
  children,
  activationMode: activationModeProp,
  ...props
}) => {
  const [listActivationMode, setListActivationMode] = useState("manual");
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const current = value === void 0 ? uncontrolled : value;
  const activationMode = activationModeProp ?? listActivationMode;
  return <TabsMeasureValueContext.Provider value={current}>
      <TabsActivationContext.Provider value={setListActivationMode}>
        <TabsPrimitive.Root
    className={cn("flex w-full min-w-0 flex-col", className)}
    data-slot="tabs"
    defaultValue={defaultValue}
    onValueChange={(next) => {
      if (value === void 0) {
        setUncontrolled(next);
      }
      onValueChange?.(next);
    }}
    value={value}
    {...props}
    activationMode={activationMode}
  >
          {children}
        </TabsPrimitive.Root>
      </TabsActivationContext.Provider>
    </TabsMeasureValueContext.Provider>;
};
const TabsList = ({
  className,
  variant = "underline",
  children,
  activateOnFocus = false,
  ...props
}) => {
  const setActivationMode = useContext(TabsActivationContext);
  const mode = activateOnFocus ? "automatic" : "manual";
  useLayoutEffect(() => {
    setActivationMode?.(mode);
  }, [mode, setActivationMode]);
  return <TabsVariantContext.Provider value={variant}>
      <TabsPrimitive.List
    className={cn(listStyles(variant), className)}
    data-slot="tabs-list"
    {...props}
  >
        {children}
      </TabsPrimitive.List>
    </TabsVariantContext.Provider>;
};
const TabsTab = ({ className, children, value, ...props }) => {
  const variant = useContext(TabsVariantContext);
  return <TabsPrimitive.Trigger
    className={cn(tabStyles(variant), className)}
    data-slot="tabs-tab"
    value={value}
    {...props}
  >
      {children}
    </TabsPrimitive.Trigger>;
};
const TabsPanel = ({
  className,
  animated = false,
  children,
  ...props
}) => {
  const shouldReduceMotion = useHydrationSafeReducedMotion();
  const panelClassName = cn(
    "min-w-0 pt-4 text-muted-foreground text-sm leading-relaxed outline-none",
    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    className
  );
  if (!animated || shouldReduceMotion) {
    return <TabsPrimitive.Content
      className={panelClassName}
      data-slot="tabs-panel"
      {...props}
    >
        {children}
      </TabsPrimitive.Content>;
  }
  return <TabsPrimitive.Content asChild data-slot="tabs-panel" {...props}>
      <motion.div
    animate={{ opacity: 1 }}
    className={panelClassName}
    initial={{ opacity: 0 }}
    transition={{ duration: DURATION.default, ease: EASE_OUT }}
  >
        {children}
      </motion.div>
    </TabsPrimitive.Content>;
};
const TabsIndicator = ({ className, style, ...props }) => {
  const variant = useContext(TabsVariantContext);
  const shouldReduceMotion = useHydrationSafeReducedMotion();
  const { box, ref } = useActiveTabIndicatorBox();
  return <span
    aria-hidden="true"
    className={cn(indicatorStyles(variant, !!shouldReduceMotion), className)}
    data-slot="tabs-indicator"
    ref={ref}
    role="presentation"
    style={{ ...activeTabIndicatorStyle(variant, box), ...style }}
    {...props}
  />;
};
var stdin_default = TabsRoot;
export {
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsRoot,
  TabsTab,
  stdin_default as default
};
