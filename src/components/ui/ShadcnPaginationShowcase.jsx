import * as React from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "./ShadcnPagination";

const CAT_PAGES = [
  "Tabby index — Miso, Pebble, and Biscuit",
  "Calico notes — Clover and Marmalade",
  "Tuxedo archive — Domino and Pip",
  "Siamese index — Sesame and Oat",
  "Flawik component shelf — buttons and overlays",
  "Flawik motion notes — quiet spring timings",
  "Nap log — sunny windowsill hours",
];

export default function ShadcnPaginationShowcase() {
  const [page, setPage] = React.useState(2);
  const total = CAT_PAGES.length;

  const go = (next) => (e) => {
    e.preventDefault();
    setPage(Math.min(total, Math.max(1, next)));
  };

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex w-full max-w-lg flex-col items-center gap-4">
        <div className="w-full rounded-lg border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] px-4 py-3 text-center text-sm text-[var(--text-primary,#0A0A0A)]">
          Page <span className="font-semibold">{page}</span>: {CAT_PAGES[page - 1]}
        </div>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href={`#page-${page - 1}`} disabled={page === 1} onClick={go(page - 1)} />
            </PaginationItem>
            {[1, 2, 3].map((p) => (
              <PaginationItem key={p}>
                <PaginationLink href={`#page-${p}`} isActive={page === p} onClick={go(p)}>
                  {p}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href={`#page-${total}`} isActive={page === total} onClick={go(total)}>
                {total}
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href={`#page-${page + 1}`} disabled={page === total} onClick={go(page + 1)} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}
