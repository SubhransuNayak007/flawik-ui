import * as React from "react";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "./ShadcnResizable";

export default function ShadcnResizableShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="h-52 w-full max-w-md overflow-hidden rounded-lg border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)]">
        <ResizablePanelGroup direction="horizontal">
          <ResizablePanel defaultSize={38} minSize={20}>
            <div className="flex h-full flex-col justify-center p-4">
              <span className="text-sm font-semibold text-[var(--text-primary,#0A0A0A)]">
                Cats
              </span>
              <span className="mt-1 text-xs text-[var(--text-secondary,#525252)]">
                Miso, Pebble, Clover
              </span>
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={62} minSize={25}>
            <ResizablePanelGroup direction="vertical">
              <ResizablePanel defaultSize={50} minSize={25}>
                <div className="flex h-full items-center justify-center p-4 text-sm font-semibold text-[var(--text-primary,#0A0A0A)]">
                  Preview
                </div>
              </ResizablePanel>
              <ResizableHandle />
              <ResizablePanel defaultSize={50} minSize={25}>
                <div className="flex h-full items-center justify-center p-4 text-xs text-[var(--text-secondary,#525252)]">
                  Drag a divider or use arrow keys
                </div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
}
