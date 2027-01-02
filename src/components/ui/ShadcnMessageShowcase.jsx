import * as React from "react";
import {
  MessageGroup,
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
  MessageFooter,
} from "./ShadcnMessage";

export default function ShadcnMessageShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <MessageGroup className="w-full max-w-sm">
        <Message align="start">
          <MessageAvatar>M</MessageAvatar>
          <MessageContent>
            <MessageHeader>Miso</MessageHeader>
            <div className="rounded-lg bg-[var(--sunken,#F5F5F5)] px-3 py-2 text-sm text-[var(--text-primary,#0A0A0A)]">
              Did you finish the Flawik message component?
            </div>
            <MessageFooter>Just now</MessageFooter>
          </MessageContent>
        </Message>
        <Message align="end">
          <MessageAvatar>Y</MessageAvatar>
          <MessageContent>
            <MessageHeader>You</MessageHeader>
            <div className="rounded-lg bg-[var(--component-accent-fill,#0071EB)] px-3 py-2 text-sm text-white">
              Yes, keeping it strictly monochrome with one blue accent.
            </div>
          </MessageContent>
        </Message>
      </MessageGroup>
    </div>
  );
}
