import React, { useState } from "react";
import HeroUiPagination from "./HeroUiPagination";

export default function HeroUiPaginationShowcase() {
  const [page, setPage] = useState(2);
  const totalPages = 5;

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-md space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <HeroUiPagination>
          <HeroUiPagination.Summary>
            Page {page} of {totalPages}
          </HeroUiPagination.Summary>
          <HeroUiPagination.Content>
            <HeroUiPagination.Item>
              <HeroUiPagination.Previous
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <HeroUiPagination.PreviousIcon />
              </HeroUiPagination.Previous>
            </HeroUiPagination.Item>

            {[1, 2, 3, 4, 5].map((num) => (
              <HeroUiPagination.Item key={num}>
                <HeroUiPagination.Link
                  isActive={num === page}
                  onClick={() => setPage(num)}
                >
                  {num}
                </HeroUiPagination.Link>
              </HeroUiPagination.Item>
            ))}

            <HeroUiPagination.Item>
              <HeroUiPagination.Next
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                <HeroUiPagination.NextIcon />
              </HeroUiPagination.Next>
            </HeroUiPagination.Item>
          </HeroUiPagination.Content>
        </HeroUiPagination>
      </div>
    </div>
  );
}
