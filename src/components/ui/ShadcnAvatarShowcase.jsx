import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarBadge,
  AvatarGroup,
  AvatarGroupCount,
} from "./ShadcnAvatar";

export default function ShadcnAvatarShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-6">
        <div className="flex items-center gap-4">
          <Avatar size="sm">
            <AvatarFallback>MI</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>NO</AvatarFallback>
            <AvatarBadge aria-label="Awake" />
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback>CL</AvatarFallback>
          </Avatar>
        </div>
        <AvatarGroup>
          <Avatar>
            <AvatarFallback>MI</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>NO</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>CL</AvatarFallback>
          </Avatar>
          <AvatarGroupCount>+4</AvatarGroupCount>
        </AvatarGroup>
      </div>
    </div>
  );
}
