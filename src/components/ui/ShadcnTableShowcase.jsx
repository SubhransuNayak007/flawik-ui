import * as React from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from "./ShadcnTable";

const CATS = [
  { name: "Miso", coat: "Tabby", spot: "Windowsill", naps: 4 },
  { name: "Pebble", coat: "Grey", spot: "Cardboard box", naps: 3 },
  { name: "Clover", coat: "Calico", spot: "Bookshelf", naps: 5 },
];

export default function ShadcnTableShowcase() {
  const totalNaps = CATS.reduce((sum, c) => sum + c.naps, 0);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-md rounded-xl border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-2">
        <Table>
          <TableCaption>Daily nap counts across the library cats.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>Cat</TableHead>
              <TableHead>Coat</TableHead>
              <TableHead>Spot</TableHead>
              <TableHead className="text-right">Naps</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {CATS.map((cat) => (
              <TableRow key={cat.name}>
                <TableCell className="font-semibold text-[var(--text-primary,#0A0A0A)]">
                  {cat.name}
                </TableCell>
                <TableCell>{cat.coat}</TableCell>
                <TableCell>{cat.spot}</TableCell>
                <TableCell className="text-right tabular-nums">{cat.naps}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={3} className="text-[var(--text-primary,#0A0A0A)]">
                Total naps
              </TableCell>
              <TableCell className="text-right tabular-nums text-[var(--text-primary,#0A0A0A)]">
                {totalNaps}
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
    </div>
  );
}
