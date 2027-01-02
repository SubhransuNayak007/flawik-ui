import React, { useState } from 'react';

/**
 * CossTable — clean monochrome data table with default and card variants.
 * Adapted from cosscom/ui (MIT).
 */
export function Table({ className = '', variant = 'default', children, ...props }) {
  return (
    <div
      data-slot="table-container"
      data-variant={variant}
      className={`relative w-full overflow-x-auto ${
        variant === 'card'
          ? 'rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-xs'
          : ''
      }`}
    >
      <table
        data-slot="table"
        className={`w-full caption-bottom border-collapse text-[13px] ${className}`}
        {...props}
      >
        {children}
      </table>
    </div>
  );
}

export function TableHeader({ className = '', ...props }) {
  return (
    <thead
      data-slot="table-header"
      className={`border-b border-[var(--border)] ${className}`}
      {...props}
    />
  );
}

export function TableBody({ className = '', ...props }) {
  return (
    <tbody
      data-slot="table-body"
      className={`[&_tr:last-child]:border-0 ${className}`}
      {...props}
    />
  );
}

export function TableFooter({ className = '', ...props }) {
  return (
    <tfoot
      data-slot="table-footer"
      className={`border-t border-[var(--border)] bg-[var(--sunken)] font-semibold ${className}`}
      {...props}
    />
  );
}

export function TableRow({ className = '', selected = false, ...props }) {
  return (
    <tr
      data-slot="table-row"
      data-state={selected ? 'selected' : undefined}
      className={`border-b border-[var(--border)] transition-[background-color] duration-100 ${
        selected ? 'bg-[var(--sunken)]' : 'hover:bg-[var(--elevated)]'
      } ${className}`}
      {...props}
    />
  );
}

export function TableHead({ className = '', ...props }) {
  return (
    <th
      data-slot="table-head"
      className={`h-9 whitespace-nowrap px-3 text-left align-middle text-[12px] font-semibold text-[var(--text-secondary)] ${className}`}
      {...props}
    />
  );
}

export function TableCell({ className = '', ...props }) {
  return (
    <td
      data-slot="table-cell"
      className={`whitespace-nowrap px-3 py-2.5 align-middle text-[var(--text-primary)] ${className}`}
      {...props}
    />
  );
}

export function TableCaption({ className = '', ...props }) {
  return (
    <caption
      data-slot="table-caption"
      className={`mt-3 text-[12px] text-[var(--text-secondary)] ${className}`}
      {...props}
    />
  );
}

const DEFAULT_ROWS = [
  { id: 'miso', name: 'Miso', shelf: 'Poetry', coat: 'Tabby', naps: 4 },
  { id: 'juno', name: 'Juno', shelf: 'History', coat: 'Tuxedo', naps: 3 },
  { id: 'boba', name: 'Boba', shelf: 'Maps', coat: 'Calico', naps: 5 },
];

export default function CossTable({ rows = DEFAULT_ROWS, variant = 'card' }) {
  const [selectedId, setSelectedId] = useState('miso');
  const totalNaps = rows.reduce((sum, r) => sum + r.naps, 0);

  return (
    <div className="w-full max-w-[440px]">
      <Table variant={variant}>
        <TableHeader>
          <TableRow>
            <TableHead>Cat</TableHead>
            <TableHead>Shelf</TableHead>
            <TableHead>Coat</TableHead>
            <TableHead className="text-right">Naps</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.id}
              selected={selectedId === row.id}
              tabIndex={0}
              onClick={() => setSelectedId(row.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedId(row.id);
                }
              }}
              className="cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
            >
              <TableCell className="font-semibold">{row.name}</TableCell>
              <TableCell className="text-[var(--text-secondary)]">{row.shelf}</TableCell>
              <TableCell className="text-[var(--text-secondary)]">{row.coat}</TableCell>
              <TableCell className="text-right tabular-nums">{row.naps}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Total daily naps</TableCell>
            <TableCell className="text-right tabular-nums">{totalNaps}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
}
