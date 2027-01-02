import React, { useState } from "react";
import { FileText, X } from "lucide-react";
import {
  Attachment,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
  AttachmentActions,
  AttachmentAction,
} from "./ShadcnAttachment";

const initialFiles = [
  { id: "1", name: "nap-schedule.md", meta: "12 KB, Ready", state: "done" },
  { id: "2", name: "whisker-notes.txt", meta: "4 KB, Draft", state: "idle" },
];

export default function ShadcnAttachmentShowcase() {
  const [files, setFiles] = useState(initialFiles);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3">
        <AttachmentGroup>
          {files.map((file) => (
            <Attachment key={file.id} state={file.state} className="w-60">
              <AttachmentMedia>
                <FileText className="size-4" aria-hidden="true" />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>{file.name}</AttachmentTitle>
                <AttachmentDescription>{file.meta}</AttachmentDescription>
              </AttachmentContent>
              <AttachmentActions>
                <AttachmentAction
                  aria-label={`Remove ${file.name}`}
                  onClick={() => setFiles((prev) => prev.filter((f) => f.id !== file.id))}
                >
                  <X className="size-3.5" aria-hidden="true" />
                </AttachmentAction>
              </AttachmentActions>
            </Attachment>
          ))}
        </AttachmentGroup>
        {files.length === 0 && (
          <button
            type="button"
            onClick={() => setFiles(initialFiles)}
            className="rounded-md border border-[var(--border,#E5E5E5)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary,#0A0A0A)] hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            Restore attachments
          </button>
        )}
      </div>
    </div>
  );
}
