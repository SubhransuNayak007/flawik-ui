import React from "react";
import WordRelay from "./smooth/word-relay";
function WordRelayDemo() {
  return <div className="@container mx-auto grid w-full max-w-3xl justify-items-center px-6 py-24">
      <WordRelay
    before="Ship"
    bridge="with"
    className="text-[clamp(2rem,7.8cqi,4.2rem)]"
    destination="confidence"
    word="faster"
  />
    </div>;
}
export {
  WordRelayDemo as default
};
