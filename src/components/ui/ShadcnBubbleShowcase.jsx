import React from "react";
import { Heart } from "lucide-react";
import {
  BubbleGroup,
  Bubble,
  BubbleContent,
  BubbleReactions,
} from "./ShadcnBubble";

export default function ShadcnBubbleShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <BubbleGroup className="w-full max-w-sm pb-2">
        <Bubble variant="secondary" align="start">
          <BubbleContent>
            Did Miso claim the sunlit chair next to the bookshelf again?
          </BubbleContent>
        </Bubble>
        <Bubble variant="default" align="end">
          <BubbleContent>
            Yes. She curled up right on top of the open notebook.
          </BubbleContent>
          <BubbleReactions>
            <Heart className="size-3" aria-hidden="true" />
            <span>2</span>
          </BubbleReactions>
        </Bubble>
        <Bubble variant="outline" align="start">
          <BubbleContent>Guess the library stays quiet for another hour.</BubbleContent>
        </Bubble>
      </BubbleGroup>
    </div>
  );
}
