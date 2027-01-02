import React from "react";
import UndoRow from "./smooth/undo-row";
import {
  FileImage,
  FileSpreadsheet,
  FileText,
  PanelsTopLeft
} from "lucide-react";
const files = [
  {
    description: "2.4 MB \xB7 Updated today",
    icon: <FileText className="text-brand-ink" />,
    id: "pitch",
    label: "Studio brief.pdf"
  },
  {
    description: "Updated yesterday",
    icon: <PanelsTopLeft className="text-blue-ink" />,
    id: "site",
    label: "Catalogue v3.fig"
  },
  {
    description: "4.1 MB \xB7 Updated today",
    icon: <FileImage className="text-amber-ink" />,
    id: "proof",
    label: "Contact sheet.png"
  },
  {
    description: "86 KB \xB7 Friday",
    icon: <FileSpreadsheet className="text-green-ink" />,
    id: "budget",
    label: "Print budget.xlsx"
  }
];
function UndoRowDemo() {
  return <UndoRow files={files} />;
}
export {
  UndoRowDemo as default
};
