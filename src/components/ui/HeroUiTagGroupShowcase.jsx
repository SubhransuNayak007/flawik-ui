import React, { useState } from "react";
import HeroUiTag from "./HeroUiTag";
import HeroUiTagGroup from "./HeroUiTagGroup";

const INITIAL_TAGS = [
  { id: "catalog", label: "Catalog" },
  { id: "whiskers", label: "Whiskers" },
  { id: "recipes", label: "Recipes" },
  { id: "sunny-ledge", label: "Sunny ledge" },
];

export default function HeroUiTagGroupShowcase() {
  const [tags, setTags] = useState(INITIAL_TAGS);
  const [selected, setSelected] = useState(new Set(["catalog"]));

  const handleRemove = (id) => {
    setTags((prev) => prev.filter((t) => t.id !== id));
    setSelected((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-[var(--text-primary)]">Library tags</p>
          {tags.length < INITIAL_TAGS.length && (
            <button
              type="button"
              onClick={() => setTags(INITIAL_TAGS)}
              className="text-xs font-semibold text-[var(--component-accent,#007AFF)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
            >
              Reset
            </button>
          )}
        </div>
        <HeroUiTagGroup
          selectionMode="multiple"
          selectedKeys={selected}
          onSelectionChange={setSelected}
          onRemove={handleRemove}
          aria-label="Library tags"
        >
          <HeroUiTagGroup.List>
            {tags.map((tag) => (
              <HeroUiTag key={tag.id} id={tag.id} allowsRemoving>
                {tag.label}
              </HeroUiTag>
            ))}
          </HeroUiTagGroup.List>
        </HeroUiTagGroup>
      </div>
    </div>
  );
}
