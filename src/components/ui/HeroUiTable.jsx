import React from "react";

function TableRoot({ children, variant = "default", className = "", ...props }) {
  return (
    <div
      data-slot="table"
      data-variant={variant}
      className={`w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function TableScrollContainer({ children, className = "", ...props }) {
  return (
    <div
      data-slot="table-scroll-container"
      className={`w-full overflow-x-auto ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function TableContent({ children, className = "", ...props }) {
  return (
    <table
      data-slot="table-content"
      className={`w-full border-collapse text-left text-sm ${className}`.trim()}
      {...props}
    >
      {children}
    </table>
  );
}

function TableHeader({ children, className = "", ...props }) {
  return (
    <thead
      data-slot="table-header"
      className={`border-b border-[var(--border)] bg-[var(--sunken)] ${className}`.trim()}
      {...props}
    >
      <tr>{children}</tr>
    </thead>
  );
}

function TableColumn({ children, className = "", ...props }) {
  return (
    <th
      scope="col"
      data-slot="table-column"
      className={`px-4 py-2.5 text-xs font-semibold text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </th>
  );
}

function TableBody({ children, className = "", ...props }) {
  return (
    <tbody
      data-slot="table-body"
      className={`divide-y divide-[var(--border)] ${className}`.trim()}
      {...props}
    >
      {children}
    </tbody>
  );
}

function TableRow({ children, className = "", ...props }) {
  return (
    <tr
      data-slot="table-row"
      className={`transition-colors hover:bg-[var(--sunken)]/60 ${className}`.trim()}
      {...props}
    >
      {children}
    </tr>
  );
}

function TableCell({ children, className = "", ...props }) {
  return (
    <td
      data-slot="table-cell"
      className={`px-4 py-2.5 text-sm text-[var(--text-primary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </td>
  );
}

function TableFooter({ children, className = "", ...props }) {
  return (
    <div
      data-slot="table-footer"
      className={`border-t border-[var(--border)] bg-[var(--sunken)]/50 px-4 py-2 text-xs text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

export const HeroUiTable = Object.assign(TableRoot, {
  ScrollContainer: TableScrollContainer,
  Content: TableContent,
  Header: TableHeader,
  Column: TableColumn,
  Body: TableBody,
  Row: TableRow,
  Cell: TableCell,
  Footer: TableFooter,
});

export default HeroUiTable;
