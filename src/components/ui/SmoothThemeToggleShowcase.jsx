import React from "react";
"use client";
import ThemeToggle from "./smooth/theme-toggle";
import { useTheme } from "./smooth-lib/next-themes";
import { useState, useSyncExternalStore } from "react";
const subscribeToMount = () => () => void 0;
const isMounted = () => true;
const isServer = () => false;
const VariantScene = ({
  variant,
  showSystem = false
}) => {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribeToMount, isMounted, isServer);
  const [selection, setSelection] = useState();
  const theme = selection ?? (mounted && resolvedTheme === "dark" ? "dark" : "light");
  const binaryTheme = theme === "system" ? "light" : theme;
  return <div className="flex items-center justify-center p-8">
      <ThemeToggle
    onThemeChange={setSelection}
    showSystem={showSystem}
    size="md"
    theme={showSystem ? theme : binaryTheme}
    variant={variant}
  />
    </div>;
};
const FeaturesDemo = () => <VariantScene variant="sun-moon" />;
const SunMoonDemo = () => <VariantScene variant="sun-moon" />;
const PillDemo = () => <VariantScene variant="pill" />;
const SwitchDemo = () => <VariantScene variant="switch" />;
const OrbDemo = () => <VariantScene variant="orb" />;
const BinaryDemo = () => <VariantScene showSystem={false} variant="pill" />;
const ThreeWayDemo = () => <VariantScene showSystem variant="switch" />;
const demoScenes = {
  Binary: BinaryDemo,
  Features: FeaturesDemo,
  Orb: OrbDemo,
  Pill: PillDemo,
  "Sun Moon": SunMoonDemo,
  Switch: SwitchDemo,
  "Three-way": ThreeWayDemo
};
function ThemeToggleDemo() {
  return <FeaturesDemo />;
}
export {
  ThemeToggleDemo as default,
  demoScenes
};
