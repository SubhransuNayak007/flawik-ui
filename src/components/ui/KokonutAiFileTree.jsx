import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, FileCode2, Folder, FolderOpen, Search } from 'lucide-react';

const TREE = [
  {
    id: 'src',
    name: 'src',
    type: 'dir',
    children: [
      { id: 'app', name: 'App.jsx', type: 'file', size: '4.2 kB', role: 'Root routes and shell' },
      {
        id: 'ui',
        name: 'components/ui',
        type: 'dir',
        children: [
          { id: 'orb', name: 'InteractiveOrbCanvas.jsx', type: 'file', size: '6.8 kB', role: '3D Canvas particle sphere' },
          { id: 'deck', name: 'PhysicsDragDeck.jsx', type: 'file', size: '5.1 kB', role: 'Spring swipe card deck' },
          { id: 'tree', name: 'KokonutAiFileTree.jsx', type: 'file', size: '3.9 kB', role: 'Interactive explorer tree' },
        ],
      },
      { id: 'idx', name: 'index.css', type: 'file', size: '8.4 kB', role: 'Neutral and blue CSS tokens' },
    ],
  },
  {
    id: 'scripts',
    name: 'scripts',
    type: 'dir',
    children: [
      { id: 'mono', name: 'check-monochrome.mjs', type: 'file', size: '5.6 kB', role: 'Saturation gate across repo' },
      { id: 'reg', name: 'generate-registry.mjs', type: 'file', size: '6.1 kB', role: 'Manifest builder' },
    ],
  },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutAiFileTree — interactive collapsible file explorer with search filter,
 * active selection, and live file detail bar.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiFileTree({ className = '' }) {
  const [openDirs, setOpenDirs] = useState(() => new Set(['src', 'ui']));
  const [selected, setSelected] = useState({ id: 'orb', name: 'InteractiveOrbCanvas.jsx', size: '6.8 kB', role: '3D Canvas particle sphere' });
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();

  const toggleDir = (id) => {
    setOpenDirs((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filterNodes = useMemo(() => {
    const walk = (nodes) =>
      nodes
        .map((n) => {
          if (n.type === 'file') {
            if (!q || n.name.toLowerCase().includes(q)) return n;
            return null;
          }
          const kids = walk(n.children || []);
          if (!q || kids.length > 0 || n.name.toLowerCase().includes(q)) return { ...n, children: kids };
          return null;
        })
        .filter(Boolean);
    return walk(TREE);
  }, [q]);

  const renderNodes = (nodes, depth = 0) =>
    nodes.map((node) => {
      if (node.type === 'dir') {
        const isOpen = q ? true : openDirs.has(node.id);
        return (
          <div key={node.id}>
            <button
              type="button"
              onClick={() => toggleDir(node.id)}
              style={{ paddingLeft: `${8 + depth * 14}px` }}
              className={`flex w-full items-center gap-1.5 rounded-lg py-1.5 pr-2 text-left text-[12px] font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] ${FOCUS}`}
            >
              {isOpen ? <ChevronDown className="h-3.5 w-3.5 text-[var(--text-subtle)]" /> : <ChevronRight className="h-3.5 w-3.5 text-[var(--text-subtle)]" />}
              {isOpen ? <FolderOpen className="h-3.5 w-3.5 text-[var(--component-accent)]" /> : <Folder className="h-3.5 w-3.5 text-[var(--text-secondary)]" />}
              <span className="truncate">{node.name}</span>
            </button>
            {isOpen && node.children && <div>{renderNodes(node.children, depth + 1)}</div>}
          </div>
        );
      }
      const isAct = selected?.id === node.id;
      return (
        <button
          key={node.id}
          type="button"
          onClick={() => setSelected(node)}
          style={{ paddingLeft: `${26 + depth * 14}px` }}
          className={`flex w-full items-center justify-between gap-2 rounded-lg py-1.5 pr-2.5 text-left text-[12px] transition-colors ${
            isAct ? 'bg-[var(--component-accent)]/12 font-semibold text-[var(--component-accent)]' : 'text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]'
          } ${FOCUS}`}
        >
          <span className="flex min-w-0 items-center gap-1.5">
            <FileCode2 className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate font-mono text-[11px]">{node.name}</span>
          </span>
          <span className="shrink-0 font-mono text-[10px] tabular-nums text-[var(--text-subtle)]">{node.size}</span>
        </button>
      );
    });

  return (
    <div className={`w-full max-w-[400px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="relative mb-3">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-subtle)]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search files..."
          aria-label="Search files"
          className={`w-full rounded-xl border border-[var(--border)] bg-[var(--sunken)] py-1.5 pl-8 pr-3 text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] ${FOCUS}`}
        />
      </div>

      <div className="min-h-[172px] space-y-0.5 rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-2">
        {filterNodes.length > 0 ? renderNodes(filterNodes) : (
          <p className="py-10 text-center text-[12px] text-[var(--text-secondary)]">No matching files.</p>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-2">
        <div className="min-w-0">
          <p className="truncate font-mono text-[11px] font-semibold text-[var(--text-primary)]">{selected.name}</p>
          <p className="truncate text-[11px] text-[var(--text-secondary)]">{selected.role}</p>
        </div>
        <span className="shrink-0 font-mono text-[10px] tabular-nums text-[var(--component-accent)]">{selected.size}</span>
      </div>
    </div>
  );
}
