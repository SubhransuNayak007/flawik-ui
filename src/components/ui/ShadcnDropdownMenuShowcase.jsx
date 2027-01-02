import * as React from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuShortcut,
} from "./ShadcnDropdownMenu";

export default function ShadcnDropdownMenuShowcase() {
  const [showPurrs, setShowPurrs] = React.useState(true);
  const [sort, setSort] = React.useState("recent");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <DropdownMenu>
        <DropdownMenuTrigger>Library options</DropdownMenuTrigger>
        <DropdownMenuContent align="center" className="w-56">
          <DropdownMenuLabel>Cat cards</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            Copy source
            <DropdownMenuShortcut>C</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuCheckboxItem
            checked={showPurrs}
            onCheckedChange={setShowPurrs}
          >
            Show purr notes
          </DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuLabel>Sort order</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
            <DropdownMenuRadioItem value="recent">Most recent</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="alpha">Alphabetical</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
