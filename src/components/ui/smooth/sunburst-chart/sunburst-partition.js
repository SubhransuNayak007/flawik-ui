import {
  hierarchy,
  partition
} from "d3-hierarchy";
function leafValue(node) {
  if (node.children && node.children.length > 0) {
    return 0;
  }
  const v = Number(node.value);
  return Number.isFinite(v) && v > 0 ? v : 0;
}
function buildArcs(data) {
  const rootNode = data && typeof data === "object" ? data : { children: [], name: "" };
  const root = partition().size([1, 1])(
    hierarchy(rootNode, (d) => d.children).sum(leafValue)
  );
  const ids = /* @__PURE__ */ new Map();
  const rootId = rootNode.name || "root";
  ids.set(root, rootId);
  const focusById = {};
  const arcs = [];
  let maxDepth = 0;
  root.each((node) => {
    if (node.parent) {
      const parentId2 = ids.get(node.parent) ?? rootId;
      const siblings = node.parent.children ?? [];
      const position = siblings.indexOf(node);
      const repeats = siblings.slice(0, position).filter((s) => s.data.name === node.data.name).length;
      ids.set(
        node,
        `${parentId2}/${node.data.name}${repeats ? `~${repeats + 1}` : ""}`
      );
    }
    const id = ids.get(node) ?? rootId;
    const parentId = node.parent ? ids.get(node.parent) ?? null : null;
    const entry = {
      depth: node.depth,
      hasChildren: Boolean(node.children?.length),
      id,
      name: node.data.name,
      parentId,
      value: node.value ?? 0,
      x0: node.x0,
      x1: node.x1
    };
    focusById[id] = entry;
    maxDepth = Math.max(maxDepth, node.depth);
    if (!node.parent) {
      return;
    }
    const lineage = node.ancestors().reverse();
    const branch = lineage[1] ?? node;
    const inherited = [...lineage].reverse().find((n) => n.depth > 0 && n.data.color)?.data.color;
    arcs.push({
      ...entry,
      ancestorIds: lineage.slice(0, -1).map((n) => ids.get(n) ?? rootId),
      arcIndex: arcs.length,
      branchIndex: Math.max(0, (root.children ?? []).indexOf(branch)),
      color: inherited,
      node: node.data,
      pattern: node.data.pattern
    });
  });
  return { arcs, focusById, maxDepth, rootId };
}
export {
  buildArcs
};
