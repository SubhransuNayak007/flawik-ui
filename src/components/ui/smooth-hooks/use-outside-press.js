"use client";
import { useEffect } from "react";
function useOutsidePress(root, enabled, dismiss) {
  useEffect(() => {
    const node = root.current;
    if (!(enabled && node)) {
      return;
    }
    const handlePress = (event) => {
      if (!event.composedPath().includes(node)) {
        dismiss();
      }
    };
    const doc = node.ownerDocument;
    doc.addEventListener("pointerdown", handlePress, true);
    return () => doc.removeEventListener("pointerdown", handlePress, true);
  }, [root, enabled, dismiss]);
}
export {
  useOutsidePress
};
