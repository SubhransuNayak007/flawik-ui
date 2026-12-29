import React, { useState } from 'react';
import { ChevronRight, FileText, Folder } from 'lucide-react';

/**
 * FileTree — collapsible hierarchical file explorer tree with keyboard
 * support and active file highlight. Adapted from magicuidesign/magicui (MIT).
 */
function TreeNode({ node, selected, onSelect, depth = 0 }) {
  const [open, setOpen] = useState(node.defaultOpen ?? true);
  const isDir = Array.isArray(node.children);

  if (!isDir) {
    const active = selected === node.name;
    return (
      <button
        type="button"
        onClick={() => onSelect(node.name)}
        style={{ paddingLeft: `${depth * 16 + 12}px` }}
        className={`flex w-full cursor-pointer items-center gap-2 rounded-lg py-1.5 pr-3 text-left text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
          active
            ? 'bg-[var(--elevated)] font-semibold text-[var(--component-accent,#007aff)]'
            : 'text-[var(--text-secondary)] hover:bg-[var(--elevated)]/60 hover:text-[var(--text-primary)]'
        }`}
      >
        <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="truncate">{node.name}</span>
      </button>
    );
  }

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
        className="flex w-full cursor-pointer items-center gap-1.5 rounded-lg py-1.5 pr-3 text-left text-[13px] font-semibold text-[var(--text-primary)] hover:bg-[var(--elevated)]/60 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        <ChevronRight className={`h-3.5 w-3.5 shrink-0 text-[var(--text-subtle)] transition-transform ${open ? 'rotate-90' : ''}`} />
        <Folder className="h-3.5 w-3.5 shrink-0 text-[var(--text-subtle)]" aria-hidden="true" />
        <span className="truncate">{node.name}</span>
      </button>
      {open && (
        <div>
          {node.children.map((child) => (
            <TreeNode key={child.name} node={child} selected={selected} onSelect={onSelect} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function FileTree({ nodes = [], className = '' }) {
  const [selected, setSelected] = useState('Miso.md');
  return (
    <div className={`w-full max-w-[300px] rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-3 font-mono ${className}`}>
      {nodes.map((n) => (
        <TreeNode key={n.name} node={n} selected={selected} onSelect={setSelected} />
      ))}
    </div>
  );
}
