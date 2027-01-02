"use client";
import {
  useChartFamilyMessages
} from "../chart";
const flowChartMessages = {
  funnelKeyboardHint: "Use the arrow keys to move between stages, Home and End to jump to the first and last.",
  funnelStage: (label, value, percent) => `${label}: ${value}, ${percent} of the first stage`,
  heatmapCell: (label, value, level) => `${label}: ${value}, ${level}`,
  heatmapKeyboardHint: "Use the arrow keys to move between cells, Home and End to jump to the first and last cell of the row.",
  heatmapLegend: "Colour scale",
  heatmapLess: "Less",
  heatmapLevel: (level, levels) => level === 0 ? "no activity" : `level ${level} of ${levels}`,
  heatmapMore: "More",
  heatmapNoValue: "No data",
  heatmapQuarter: (quarter) => `Q${quarter}`,
  sankeyFlow: "Flow",
  sankeyKeyboardHint: "Up and down move between the nodes of a column, left and right change column. Shift with right enters the outgoing flows of a node, Shift with left its incoming flows; on a flow, up and down move between its siblings, left goes to its source and right to its target.",
  sankeyLink: (source, target, value) => `${source} to ${target}: ${value}`,
  sankeyNode: (name, value, incoming, outgoing) => `${name}: ${value}, ${incoming} incoming ${incoming === 1 ? "flow" : "flows"}, ${outgoing} outgoing ${outgoing === 1 ? "flow" : "flows"}`
};
function useFlowChartMessages() {
  return useChartFamilyMessages(flowChartMessages);
}
export {
  flowChartMessages,
  useFlowChartMessages
};
