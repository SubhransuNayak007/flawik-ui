import React from "react";
import HeroUiTable from "./HeroUiTable";

const CATS = [
  { name: "Mittens", shelf: "Typography", spot: "West window" },
  { name: "Whiskers", shelf: "Components", spot: "Reading rug" },
  { name: "Clover", shelf: "Recipes", spot: "Front desk" },
];

export default function HeroUiTableShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-md">
        <HeroUiTable>
          <HeroUiTable.ScrollContainer>
            <HeroUiTable.Content aria-label="Library cats roster">
              <HeroUiTable.Header>
                <HeroUiTable.Column>Cat</HeroUiTable.Column>
                <HeroUiTable.Column>Shelf</HeroUiTable.Column>
                <HeroUiTable.Column>Favorite spot</HeroUiTable.Column>
              </HeroUiTable.Header>
              <HeroUiTable.Body>
                {CATS.map((cat) => (
                  <HeroUiTable.Row key={cat.name}>
                    <HeroUiTable.Cell className="font-semibold">{cat.name}</HeroUiTable.Cell>
                    <HeroUiTable.Cell className="text-[var(--text-secondary)]">
                      {cat.shelf}
                    </HeroUiTable.Cell>
                    <HeroUiTable.Cell className="text-[var(--text-secondary)]">
                      {cat.spot}
                    </HeroUiTable.Cell>
                  </HeroUiTable.Row>
                ))}
              </HeroUiTable.Body>
            </HeroUiTable.Content>
          </HeroUiTable.ScrollContainer>
          <HeroUiTable.Footer>3 cats currently cataloged</HeroUiTable.Footer>
        </HeroUiTable>
      </div>
    </div>
  );
}
