import React, { useMemo, useState } from 'react';
import { Archive, ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Search } from 'lucide-react';

const INITIAL_ROWS = [
  { id: 'c1', name: 'Interactive Orb Canvas', category: 'Backgrounds', reads: 1840, status: 'Ready' },
  { id: 'c2', name: 'Magnetic Command Palette', category: 'Navbars', reads: 1625, status: 'Ready' },
  { id: 'c3', name: 'Elastic Audio Deck', category: 'Widgets', reads: 1392, status: 'Draft' },
  { id: 'c4', name: 'Spring Kanban Workspace', category: 'Widgets', reads: 1218, status: 'Ready' },
  { id: 'c5', name: 'Interactive Chart Studio', category: 'Charts', reads: 1544, status: 'Ready' },
  { id: 'c6', name: 'Liquid Glass Dock Pro', category: 'Navbars', reads: 1410, status: 'Ready' },
  { id: 'c7', name: 'Morphing Filter Drawer', category: 'Cards', reads: 980, status: 'Review' },
  { id: 'c8', name: 'Interactive Credit Card 3D', category: 'Cards', reads: 1712, status: 'Ready' },
];

const PAGE_SIZE = 5;
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * ReactiveDataTable — searchable, multi-column sortable data grid with
 * row selection, bulk archive action bar, density switch, and pagination.
 */
export default function ReactiveDataTable({ className = '' }) {
  const [rows, setRows] = useState(INITIAL_ROWS);
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState('reads');
  const [sortDir, setSortDir] = useState('desc');
  const [selected, setSelected] = useState(() => new Set());
  const [compact, setCompact] = useState(false);
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? rows.filter(
          (r) =>
            r.name.toLowerCase().includes(q) ||
            r.category.toLowerCase().includes(q) ||
            r.status.toLowerCase().includes(q)
        )
      : rows;
    return [...list].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      const cmp = typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv));
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [rows, query, sortKey, sortDir]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount - 1);
  const pageRows = filtered.slice(safePage * PAGE_SIZE, (safePage + 1) * PAGE_SIZE);

  const allOnPageSelected = pageRows.length > 0 && pageRows.every((r) => selected.has(r.id));

  const toggleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir(key === 'reads' ? 'desc' : 'asc');
    }
  };

  const toggleOne = (id) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAllPage = () => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (allOnPageSelected) pageRows.forEach((r) => next.delete(r.id));
      else pageRows.forEach((r) => next.add(r.id));
      return next;
    });
  };

  const archiveSelected = () => {
    setRows((prev) => prev.filter((r) => !selected.has(r.id)));
    setSelected(new Set());
  };

  const restoreAll = () => {
    setRows(INITIAL_ROWS);
    setSelected(new Set());
    setQuery('');
    setPage(0);
  };

  const cellPad = compact ? 'py-1.5' : 'py-2.5';

  return (
    <div className={`w-full max-w-[540px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <div className="relative min-w-[180px] flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-subtle)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(0); }}
            placeholder="Filter catalog rows..."
            aria-label="Filter catalog rows"
            className={`w-full rounded-xl border border-[var(--border)] bg-[var(--sunken)] py-1.5 pl-8 pr-3 text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] ${FOCUS}`}
          />
        </div>
        <div className="flex items-center gap-1.5">
          <div className="flex rounded-xl bg-[var(--sunken)] p-0.5">
            {[
              { id: 'comfy', label: 'Comfy', val: false },
              { id: 'compact', label: 'Compact', val: true },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={compact === opt.val}
                onClick={() => setCompact(opt.val)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  compact === opt.val ? 'bg-[var(--surface)] text-[var(--text-primary)] shadow-xs' : 'text-[var(--text-secondary)]'
                } ${FOCUS}`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          {rows.length < INITIAL_ROWS.length && (
            <button
              type="button"
              onClick={restoreAll}
              className={`rounded-xl border border-[var(--border)] px-2.5 py-1 text-[11px] font-semibold text-[var(--component-accent)] ${FOCUS}`}
            >
              Restore
            </button>
          )}
        </div>
      </div>

      {selected.size > 0 && (
        <div className="mb-2.5 flex items-center justify-between rounded-xl border border-[var(--component-accent)]/30 bg-[var(--component-accent)]/10 px-3 py-1.5">
          <span className="text-[12px] font-semibold tabular-nums text-[var(--component-accent)]">
            {selected.size} selected
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSelected(new Set())}
              className={`text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] ${FOCUS}`}
            >
              Clear
            </button>
            <button
              type="button"
              onClick={archiveSelected}
              className={`flex items-center gap-1 rounded-lg bg-[var(--component-accent-fill)] px-2.5 py-1 text-[11px] font-semibold text-white ${FOCUS}`}
            >
              <Archive className="h-3 w-3" />
              Archive
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-[var(--border)]">
        <table className="w-full border-collapse text-left">
          <thead className="bg-[var(--sunken)] text-[11px] font-semibold text-[var(--text-secondary)]">
            <tr>
              <th className="w-9 px-3 py-2">
                <input
                  type="checkbox"
                  checked={allOnPageSelected}
                  onChange={toggleAllPage}
                  aria-label="Select all rows on this page"
                  className={`h-3.5 w-3.5 rounded accent-[var(--component-accent)] ${FOCUS}`}
                />
              </th>
              {[
                { key: 'name', label: 'Component' },
                { key: 'category', label: 'Category' },
                { key: 'reads', label: 'Reads', align: 'text-right' },
                { key: 'status', label: 'Status' },
              ].map((col) => (
                <th key={col.key} className={`px-2.5 py-2 ${col.align || ''}`}>
                  <button
                    type="button"
                    onClick={() => toggleSort(col.key)}
                    className={`inline-flex items-center gap-1 font-semibold hover:text-[var(--text-primary)] ${FOCUS}`}
                  >
                    {col.label}
                    {sortKey === col.key && (sortDir === 'asc' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />)}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)] text-[12px]">
            {pageRows.map((row) => {
              const checked = selected.has(row.id);
              return (
                <tr key={row.id} className={checked ? 'bg-[var(--component-accent)]/6' : 'hover:bg-[var(--sunken)]/60'}>
                  <td className={`px-3 ${cellPad}`}>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleOne(row.id)}
                      aria-label={`Select ${row.name}`}
                      className={`h-3.5 w-3.5 rounded accent-[var(--component-accent)] ${FOCUS}`}
                    />
                  </td>
                  <td className={`px-2.5 font-semibold text-[var(--text-primary)] ${cellPad}`}>{row.name}</td>
                  <td className={`px-2.5 text-[var(--text-secondary)] ${cellPad}`}>{row.category}</td>
                  <td className={`px-2.5 text-right font-mono tabular-nums text-[var(--text-primary)] ${cellPad}`}>
                    {row.reads.toLocaleString()}
                  </td>
                  <td className={`px-2.5 ${cellPad}`}>
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        row.status === 'Ready'
                          ? 'bg-[var(--component-accent)]/12 text-[var(--component-accent)]'
                          : 'bg-[var(--sunken)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              );
            })}
            {pageRows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-[12px] text-[var(--text-secondary)]">
                  No matching rows. Try clearing the search filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
        <span className="tabular-nums">
          {filtered.length} rows, page {safePage + 1} of {pageCount}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={safePage === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            aria-label="Previous page"
            className={`flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] disabled:opacity-40 ${FOCUS}`}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={safePage >= pageCount - 1}
            onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
            aria-label="Next page"
            className={`flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] disabled:opacity-40 ${FOCUS}`}
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
