import * as React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ShadcnTabs";

export default function ShadcnTabsShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <Tabs defaultValue="miso" className="w-full max-w-sm">
        <TabsList className="w-full">
          <TabsTrigger value="miso">Miso</TabsTrigger>
          <TabsTrigger value="pebble">Pebble</TabsTrigger>
          <TabsTrigger value="clover">Clover</TabsTrigger>
        </TabsList>
        <TabsContent value="miso" className="rounded-lg border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-4 text-sm text-[var(--text-secondary,#525252)]">
          Tabby cat who prefers the warm windowsill near the Flawik desk.
        </TabsContent>
        <TabsContent value="pebble" className="rounded-lg border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-4 text-sm text-[var(--text-secondary,#525252)]">
          Grey shorthair who guards every empty cardboard box.
        </TabsContent>
        <TabsContent value="clover" className="rounded-lg border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-4 text-sm text-[var(--text-secondary,#525252)]">
          Calico explorer who naps on top of the reference bookshelf.
        </TabsContent>
      </Tabs>
    </div>
  );
}
