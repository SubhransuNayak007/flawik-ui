import React from 'react';
import { FileText, FileCode, FileImage, Folder } from 'lucide-react';

const ICON_ITEMS = [
  { id: 'doc', label: 'README.md', meta: '4 KB', Icon: FileText },
  { id: 'code', label: 'CatIndex.jsx', meta: '12 KB', Icon: FileCode },
  { id: 'img', label: 'moon-cat.jpg', meta: '184 KB', Icon: FileImage },
  { id: 'dir', label: 'archive/', meta: '16 files', Icon: Folder },
];

/**
 * CultFileIcons — monochrome file & folder glyph set with clean metadata rows.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultFileIcons({
  items = ICON_ITEMS,
  className = '',
}) {
  return (
    <div
      className={`w-full max-w-[320px] divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 ${className}`}
    >
      {items.map((item) => {
        const Icon = item.Icon;
        return (
          <div key={item.id} className="flex items-center justify-between py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)]">
                <Icon size={15} aria-hidden="true" />
              </span>
              <span className="text-[13px] font-semibold text-[var(--text-primary)]">
                {item.label}
              </span>
            </div>
            <span className="font-mono text-[11px] text-[var(--text-subtle)]">{item.meta}</span>
          </div>
        );
      })}
    </div>
  );
}
