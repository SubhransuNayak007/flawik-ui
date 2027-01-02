"use client";
import {
  useChartFamilyMessages
} from "../chart";
const ganttMessages = {
  ganttAddDependency: "Drag to add dependency",
  ganttBlocks: (names) => `Blocks ${names}.`,
  ganttDependsOn: (names) => `Depends on ${names}.`,
  ganttKeyboardHint: "Use the up and down arrow keys to move between tasks, left and right to move between the phases of a task, Enter to select, Shift with left or right to move through time, Page Up and Page Down to move a whole view.",
  ganttOngoing: "ongoing",
  ganttPreviousWeek: "previous week",
  ganttProgress: (percent) => `${percent} done`,
  ganttQuarter: (quarter, year) => `Q${quarter} ${year}`,
  ganttRange: (start, end) => `${start} to ${end}`,
  ganttRemoveDependency: (source, target) => `Remove dependency from ${source} to ${target}`,
  ganttScale: "Time scale",
  ganttScales: { day: "Day", month: "Month", quarter: "Quarter", week: "Week" },
  ganttSelected: "selected",
  ganttTask: ({ name, kind, range, progress, selected }) => [`${name}${selected ? ", selected" : ""}`, kind, range, progress].filter(Boolean).join(", "),
  ganttTasks: "Tasks",
  ganttToday: "Today",
  ganttTodayAction: (action, period) => action === "return" ? "go back to today" : `${action === "show" ? "show" : "hide"} ${period}`
};
function useGanttMessages() {
  return useChartFamilyMessages(ganttMessages);
}
export {
  ganttMessages,
  useGanttMessages
};
