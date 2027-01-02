import * as React from "react";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
} from "./ShadcnNavigationMenu";

export default function ShadcnNavigationMenuShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Components</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#dialogs" onClick={(e) => e.preventDefault()}>
                <span className="font-semibold">Overlays</span>
                <span className="text-xs text-[var(--text-secondary,#525252)]">
                  Dialogs, drawers, and hover cards.
                </span>
              </NavigationMenuLink>
              <NavigationMenuLink href="#inputs" onClick={(e) => e.preventDefault()}>
                <span className="font-semibold">Inputs</span>
                <span className="text-xs text-[var(--text-secondary,#525252)]">
                  Fields, OTP slots, and grouped controls.
                </span>
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink
              href="#cats"
              onClick={(e) => e.preventDefault()}
              className={navigationMenuTriggerStyle}
            >
              Cats
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}
