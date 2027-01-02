import * as React from "react";
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarCheckboxItem,
} from "./ShadcnMenubar";

export default function ShadcnMenubarShowcase() {
  const [showGrid, setShowGrid] = React.useState(true);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>Library</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              New cat card
              <MenubarShortcut>Ctrl+N</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>Copy source</MenubarItem>
            <MenubarSeparator />
            <MenubarItem>Reset preview</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
              Show card grid
            </MenubarCheckboxItem>
            <MenubarSeparator />
            <MenubarItem>Toggle theme</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </div>
  );
}
