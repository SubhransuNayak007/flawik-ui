import * as React from "react";
import { CatIcon, BookmarkIcon } from "lucide-react";
import { Marker, MarkerIcon, MarkerContent } from "./ShadcnMarker";

export default function ShadcnMarkerShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex w-full max-w-sm flex-col gap-5">
        <Marker variant="border">
          <MarkerIcon>
            <BookmarkIcon />
          </MarkerIcon>
          <MarkerContent>Component notes</MarkerContent>
        </Marker>
        <Marker variant="separator">
          <MarkerIcon>
            <CatIcon />
          </MarkerIcon>
          <MarkerContent>Cat section</MarkerContent>
        </Marker>
        <Marker>
          <MarkerContent>All Flawik markers stay monochrome and untracked.</MarkerContent>
        </Marker>
      </div>
    </div>
  );
}
