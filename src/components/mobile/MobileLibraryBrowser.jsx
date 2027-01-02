import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const PAGE_SIZE = 48;

/**
 * Searchable, filterable browser over the ENTIRE indexed mobile component library
 * (full untruncated source files + extracted API arguments across all 60+ repos).
 */
export default function MobileLibraryBrowser({
  index,
  query = '',
  onSelect,
}) {
  const [platform, setPlatform] = useState('All');
  const [category, setCategory] = useState('All');
  const [repo, setRepo] = useState('All');
  const [page, setPage] = useState(1);

  const q = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    const list = index?.items || [];
    return list.filter((item) => {
      if (platform !== 'All' && item.platform !== platform) return false;
      if (category !== 'All' && item.category !== category) return false;
      if (repo !== 'All' && item.repo !== repo) return false;
      if (q && !`${item.title} ${item.repo} ${item.category} ${item.platform} ${item.fileName}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [index, platform, category, repo, q]);

  const visible = filtered.slice(0, page * PAGE_SIZE);
  const hasMore = visible.length < filtered.length;

  const resetPage = (setter) => (val) => {
    setter(val);
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Platform filter pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        {['All', ...(index?.platforms || [])].map((p) => {
          const active = platform === p;
          return (
            <button
              key={p}
              type="button"
              onClick={() => resetPage(setPlatform)(p)}
              className={`rounded-full border px-3 py-1 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                active
                  ? 'border-[var(--component-accent-fill,#0071EB)] bg-[var(--component-accent-fill,#0071EB)] font-semibold text-[#FFFFFF]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {p}
            </button>
          );
        })}
      </div>

      {/* Category & Library selectors */}
      <div className="flex flex-wrap items-center gap-2.5">
        <select
          aria-label="Filter by component category"
          value={category}
          onChange={(e) => resetPage(setCategory)(e.target.value)}
          className="h-9 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-[12.5px] text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <option value="All">All categories ({index?.categories?.length || 0})</option>
          {(index?.categories || []).map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          aria-label="Filter by upstream repository"
          value={repo}
          onChange={(e) => resetPage(setRepo)(e.target.value)}
          className="h-9 max-w-[280px] rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-[12.5px] text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <option value="All">All libraries ({index?.repos?.length || 0})</option>
          {(index?.repos || []).map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>

        <span className="ml-auto text-[12px] text-[var(--text-subtle)] tabular-nums">
          Showing {visible.length} of {filtered.length.toLocaleString('en-US')} full component files
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visible.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className="group flex flex-col gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-left transition-[border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] motion-reduce:hover:translate-y-0"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="min-w-0 truncate text-[14px] font-semibold text-[var(--text-primary)]">
                {item.title}
              </span>
              <span className="shrink-0 rounded-md border border-[var(--border)] bg-[var(--sunken)] px-1.5 py-0.5 font-mono text-[10px] uppercase text-[var(--text-subtle)]">
                {item.ext}
              </span>
            </div>
            <span className="truncate font-mono text-[11px] text-[var(--text-subtle)]">{item.repo}</span>
            <div className="flex flex-wrap gap-1">
              <span className="rounded-md border border-[var(--border)] bg-[var(--sunken)] px-1.5 py-0.5 text-[10.5px] text-[var(--text-secondary)]">
                {item.category}
              </span>
              <span className="rounded-md border border-[var(--border)] bg-[var(--sunken)] px-1.5 py-0.5 font-mono text-[10.5px] tabular-nums text-[var(--text-subtle)]">
                {item.lineCount}L
              </span>
              {item.argCount ? (
                <span className="rounded-md border border-[var(--border)] bg-[var(--sunken)] px-1.5 py-0.5 font-mono text-[10.5px] tabular-nums text-[var(--text-secondary)]">
                  {item.argCount} args
                </span>
              ) : null}
            </div>
            <div className="mt-auto flex items-center justify-between pt-1 text-[11.5px]">
              <span className="text-[var(--text-subtle)]">{item.platform}</span>
              <span className="inline-flex items-center gap-1 font-semibold text-[var(--component-accent,#007aff)]">
                Code
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </div>
          </button>
        ))}
      </div>

      {hasMore ? (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setPage((p) => p + 1)}
            className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2 text-[12.5px] font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            Load more ({(filtered.length - visible.length).toLocaleString('en-US')} remaining)
          </button>
        </div>
      ) : null}
    </div>
  );
}
