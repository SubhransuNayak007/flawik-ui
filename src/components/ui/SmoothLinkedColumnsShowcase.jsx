import React from "react";
import LinkedColumns from "./smooth/linked-columns";
const lanes = [
  [
    "Field notes",
    "Dispatches from a slower landscape.",
    "mirrored-peak",
    "Still water"
  ],
  [
    "Workbench",
    "Editor studies and working drafts.",
    "red-escarpment",
    "Red rock and shadow"
  ],
  [
    "Photos",
    "An ongoing study of colour and terrain.",
    "turquoise-falls",
    "The river falls"
  ],
  [
    "Writing",
    "Loose ideas collected on the way.",
    "golden-headland",
    "An edge of the island"
  ]
].map(([title, description, slug, caption]) => ({
  content: <div className="grid gap-2">
      <figure className="overflow-hidden rounded-md border border-border">
        <div className="relative aspect-[1.65] bg-muted">
          <img
    alt=""
    className="object-cover absolute inset-0 h-full w-full"
    src={`/images/arch/vase.jpg`}
  />
        </div>
        <figcaption className="truncate px-2 py-1.5 font-medium text-[10px]">
          {caption}
        </figcaption>
      </figure>
      <p className="border-border border-t pt-2 text-[10px] text-muted-foreground">
        Spring edition
      </p>
    </div>,
  description,
  id: slug,
  title
}));
function LinkedColumnsDemo() {
  return <LinkedColumns
    columns={lanes}
    defaultWidth={158}
    widths={[130, 158, 198, 236]}
  />;
}
export {
  LinkedColumnsDemo as default
};
