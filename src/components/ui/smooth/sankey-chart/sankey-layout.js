import {
  sankey as d3Sankey,
  sankeyCenter,
  sankeyJustify,
  sankeyLeft,
  sankeyLinkHorizontal,
  sankeyRight
} from "d3-sankey";
const ALIGN = {
  center: sankeyCenter,
  justify: sankeyJustify,
  left: sankeyLeft,
  right: sankeyRight
};
function computeSankeyLayout(data, options) {
  const byName = new Map(data.nodes.map((n, i) => [n.name, i]));
  const resolve = (ref) => typeof ref === "number" ? ref : byName.get(ref) ?? -1;
  const valid = data.links.map((link, i) => ({
    i,
    link,
    source: resolve(link.source),
    target: resolve(link.target)
  })).filter(
    (l) => l.source >= 0 && l.target >= 0 && l.source < data.nodes.length && l.target < data.nodes.length && Number.isFinite(l.link.value) && l.link.value > 0
  );
  if (!data.nodes.length) {
    return { depth: 0, links: [], nodes: [] };
  }
  const generator = d3Sankey().nodeWidth(options.nodeWidth).nodePadding(options.nodePadding).nodeAlign(ALIGN[options.nodeAlign ?? "justify"]).extent([
    [0, 0],
    [Math.max(1, options.width), Math.max(1, options.height)]
  ]);
  const graph = generator({
    links: valid.map((l) => ({
      i: l.i,
      source: l.source,
      target: l.target,
      value: l.link.value
    })),
    nodes: data.nodes.map((_, i) => ({ i }))
  });
  const linkPath = sankeyLinkHorizontal();
  const links = graph.links.map((link, index) => {
    const source = link.source.i;
    const target = link.target.i;
    return {
      datum: data.links[link.i],
      index,
      path: linkPath(link) ?? "",
      source,
      target,
      value: link.value,
      width: Math.max(1, link.width ?? 1),
      x0: link.source.x1 ?? 0,
      x1: link.target.x0 ?? 0,
      y0: link.y0 ?? 0,
      y1: link.y1 ?? 0
    };
  });
  const nodes = graph.nodes.map((node) => ({
    datum: data.nodes[node.i],
    // The drawn column is d3's `layer` (aligned), not `depth` (steps from a
    // source): with `justify` a short-path sink sits in the last column, so
    // keyboard columns and per-column colour must follow `layer`.
    depth: node.layer ?? node.depth ?? 0,
    incoming: links.filter((l) => l.target === node.i).map((l) => l.index),
    index: node.i,
    name: data.nodes[node.i].name,
    outgoing: links.filter((l) => l.source === node.i).map((l) => l.index),
    value: node.value ?? 0,
    x0: node.x0 ?? 0,
    x1: node.x1 ?? 0,
    y0: node.y0 ?? 0,
    y1: node.y1 ?? 0
  }));
  nodes.sort((a, b) => a.index - b.index);
  return { depth: Math.max(0, ...nodes.map((n) => n.depth)) + 1, links, nodes };
}
export {
  computeSankeyLayout
};
