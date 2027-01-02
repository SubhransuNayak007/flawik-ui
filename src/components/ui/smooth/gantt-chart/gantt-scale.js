const GANTT_SCALES = {
  day: { days: 7 },
  month: { days: 28 },
  quarter: { days: 91 },
  week: { days: 14 }
};
const GANTT_SCALE_NAMES = Object.keys(GANTT_SCALES);
const GANTT_TIERS = ["quarter", "month", "week", "day"];
const MS_PER_DAY = 864e5;
const ISO_DAY = /^(\d{4})-(\d{2})-(\d{2})$/;
function parseGanttDate(value) {
  if (value === null || value === void 0 || value === "") {
    return null;
  }
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }
  if (typeof value === "number") {
    return Number.isFinite(value) ? new Date(value) : null;
  }
  const iso = ISO_DAY.exec(value.trim());
  if (iso) {
    return new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
  }
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}
function calendarDay(date) {
  return Math.round(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / MS_PER_DAY
  );
}
function ganttDayOffset(date, today) {
  return calendarDay(date) - calendarDay(today);
}
function ganttDateAt(offset, today) {
  return new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() + Math.floor(offset)
  );
}
function clampProgress(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return;
  }
  return Math.min(1, Math.max(0, value));
}
function readSegment(input, index, today) {
  const start = parseGanttDate(input.start);
  if (!start) {
    return null;
  }
  const end = input.end === null ? null : parseGanttDate(input.end ?? null);
  const startDay = ganttDayOffset(start, today);
  let endDay = input.end === null ? Number.POSITIVE_INFINITY : startDay + 1;
  if (end) {
    endDay = ganttDayOffset(end, today);
  }
  if (endDay <= startDay) {
    endDay = startDay + 1;
  }
  return {
    end,
    endDay,
    index,
    kind: input.kind,
    progress: clampProgress(input.progress),
    start,
    startDay
  };
}
function readDependency(d) {
  if (typeof d === "string") {
    return { id: d, type: "FS" };
  }
  if (d && typeof d === "object" && typeof d.id === "string") {
    return {
      id: d.id,
      type: d.type ?? "FS"
    };
  }
  return null;
}
function normalizeGanttRows(data, today, keys = {}) {
  const {
    idKey = "id",
    nameKey = "name",
    startKey = "start",
    endKey = "end",
    segmentsKey = "segments",
    progressKey = "progress",
    dependenciesKey = "dependencies",
    parentKey = "parentId"
  } = keys;
  const rows = (Array.isArray(data) ? data : []).map((datum, index) => {
    const record = datum;
    const rawSegments = record[segmentsKey];
    let inputs = [];
    if (Array.isArray(rawSegments)) {
      inputs = rawSegments;
    } else if (record[startKey] !== void 0) {
      inputs = [
        {
          end: record[endKey],
          start: record[startKey]
        }
      ];
    }
    const segments = inputs.map((input, i) => readSegment(input, i, today)).filter((s) => s !== null).sort((a, b) => a.startDay - b.startDay).map((s, i) => ({ ...s, index: i }));
    const rawDeps = record[dependenciesKey];
    const dependencies = Array.isArray(rawDeps) ? rawDeps.map((d) => readDependency(d)).filter((d) => d !== null) : [];
    const parent = record[parentKey];
    return {
      datum,
      dependencies,
      endDay: segments.length ? Math.max(...segments.map((s) => s.endDay)) : 0,
      id: String(record[idKey] ?? index),
      index,
      level: 1,
      name: String(record[nameKey] ?? record[idKey] ?? index),
      parentId: typeof parent === "string" || typeof parent === "number" ? String(parent) : void 0,
      progress: clampProgress(record[progressKey]),
      segments,
      startDay: segments.length ? Math.min(...segments.map((s) => s.startDay)) : 0
    };
  });
  const byId = new Map(rows.map((r) => [r.id, r]));
  for (const row of rows) {
    let level = 1;
    let parent = row.parentId ? byId.get(row.parentId) : void 0;
    const seen = /* @__PURE__ */ new Set([row.id]);
    while (parent && !seen.has(parent.id)) {
      seen.add(parent.id);
      level += 1;
      parent = parent.parentId ? byId.get(parent.parentId) : void 0;
    }
    row.level = level;
  }
  return rows;
}
function ganttSegmentProgress(row, segment) {
  if (segment.progress !== void 0) {
    return segment.progress;
  }
  if (row.progress === void 0 || !row.segments.length) {
    return;
  }
  const finite = row.segments.filter((s) => Number.isFinite(s.endDay));
  if (!finite.length) {
    return row.progress;
  }
  const start = row.startDay;
  const end = Math.max(...finite.map((s) => s.endDay));
  const boundary = start + row.progress * (end - start);
  if (!Number.isFinite(segment.endDay)) {
    return boundary > segment.startDay ? row.progress : 0;
  }
  const span = segment.endDay - segment.startDay;
  return Math.min(1, Math.max(0, (boundary - segment.startDay) / span));
}
function ganttScaleViewport(scale, revealed, today) {
  const span = GANTT_SCALES[scale].days;
  const end = span;
  if (!revealed) {
    return { end, start: 0 };
  }
  if (scale === "month") {
    const first = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    return { end, start: ganttDayOffset(first, today) };
  }
  if (scale === "quarter") {
    const quarterStart = Math.floor(today.getMonth() / 3) * 3;
    const first = new Date(today.getFullYear(), quarterStart - 3, 1);
    return { end, start: ganttDayOffset(first, today) };
  }
  return { end, start: -7 };
}
function ganttRevealPeriod(scale, today) {
  if (scale === "month") {
    return {
      date: new Date(today.getFullYear(), today.getMonth() - 1, 1),
      unit: "month"
    };
  }
  if (scale === "quarter") {
    const quarterStart = Math.floor(today.getMonth() / 3) * 3;
    return {
      date: new Date(today.getFullYear(), quarterStart - 3, 1),
      unit: "quarter"
    };
  }
  return { date: ganttDateAt(-7, today), unit: "week" };
}
const GANTT_ZOOM_LIMITS = { max: 182, min: 7 };
function ganttZoomRange(range, factor, pivot) {
  const span = range.end - range.start;
  const next = Math.min(
    GANTT_ZOOM_LIMITS.max,
    Math.max(GANTT_ZOOM_LIMITS.min, span * factor)
  );
  const ratio = span > 0 ? (pivot - range.start) / span : 0.5;
  const start = pivot - ratio * next;
  return { end: start + next, start };
}
const TIER_DAYS = {
  day: 1,
  month: 30.4,
  quarter: 91.3,
  week: 7
};
const TIER_MIN_PX = {
  day: 22,
  month: 48,
  quarter: 48,
  week: 44
};
function ganttTierOpacity(tier, dayWidth) {
  const px = dayWidth * TIER_DAYS[tier];
  const min = TIER_MIN_PX[tier];
  return Math.min(1, Math.max(0, (px - min) / (min * 0.5)));
}
function ganttTierTicks(tier, from, to, today, weekStartsOn = 1) {
  const ticks = [];
  const first = Math.floor(from);
  const last = Math.ceil(to);
  if (last - first > 5e3) {
    return ticks;
  }
  for (let day = first; day <= last; day += 1) {
    const date = ganttDateAt(day, today);
    const keep = tier === "day" || tier === "week" && date.getDay() === weekStartsOn || tier === "month" && date.getDate() === 1 || tier === "quarter" && date.getDate() === 1 && date.getMonth() % 3 === 0;
    if (keep) {
      ticks.push({ date, day, tier });
    }
  }
  return ticks;
}
function ganttWeekendRuns(from, to, today, weekendDays = [6, 0]) {
  const runs = [];
  const set = new Set(weekendDays);
  let open = null;
  for (let day = Math.floor(from); day < Math.ceil(to); day += 1) {
    if (set.has(ganttDateAt(day, today).getDay())) {
      if (open && open.end === day) {
        open.end = day + 1;
      } else {
        open = { end: day + 1, start: day };
        runs.push(open);
      }
    }
  }
  return runs;
}
function ganttElbowPath(points, corner = "round", radius = 6) {
  if (points.length < 2) {
    return "";
  }
  const f = (n) => Math.round(n * 100) / 100;
  let d = `M${f(points[0].x)},${f(points[0].y)}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const prev = points[i - 1];
    const p = points[i];
    const next = points[i + 1];
    const inLength = Math.hypot(p.x - prev.x, p.y - prev.y);
    const outLength = Math.hypot(next.x - p.x, next.y - p.y);
    const r = corner === "miter" ? 0 : Math.min(radius, inLength / 2, outLength / 2);
    if (r <= 0) {
      d += ` L${f(p.x)},${f(p.y)}`;
      continue;
    }
    const a = {
      x: p.x - (p.x - prev.x) / inLength * r,
      y: p.y - (p.y - prev.y) / inLength * r
    };
    const b = {
      x: p.x + (next.x - p.x) / outLength * r,
      y: p.y + (next.y - p.y) / outLength * r
    };
    d += ` L${f(a.x)},${f(a.y)}`;
    d += corner === "round" ? ` Q${f(p.x)},${f(p.y)} ${f(b.x)},${f(b.y)}` : ` L${f(b.x)},${f(b.y)}`;
  }
  const last = points.at(-1);
  return last ? `${d} L${f(last.x)},${f(last.y)}` : d;
}
function ganttLinkEnds(type, source, target) {
  const fromEnd = type === "FS" || type === "FF";
  const intoStart = type === "FS" || type === "SS";
  return {
    from: { x: fromEnd ? source.x1 : source.x0, y: source.y },
    in: intoStart ? 1 : -1,
    out: fromEnd ? 1 : -1,
    to: { x: intoStart ? target.x0 : target.x1, y: target.y }
  };
}
function ganttLinkPath(link, options = {}) {
  const {
    curve = "step",
    corner = "round",
    cornerRadius = 6,
    stub = 10,
    rowHeight = 40
  } = options;
  const { from, to } = link;
  if (curve === "bump") {
    const k = Math.max(stub * 3, Math.abs(to.x - from.x) / 2);
    const f = (n) => Math.round(n * 100) / 100;
    return `M${f(from.x)},${f(from.y)} C${f(from.x + link.out * k)},${f(from.y)} ${f(to.x - link.in * k)},${f(to.y)} ${f(to.x)},${f(to.y)}`;
  }
  const lo = Math.max(
    link.out > 0 ? from.x + stub : Number.NEGATIVE_INFINITY,
    link.in < 0 ? to.x + stub : Number.NEGATIVE_INFINITY
  );
  const hi = Math.min(
    link.out < 0 ? from.x - stub : Number.POSITIVE_INFINITY,
    link.in > 0 ? to.x - stub : Number.POSITIVE_INFINITY
  );
  if (lo <= hi) {
    const mx = link.out > 0 ? lo : hi;
    return ganttElbowPath(
      [from, { x: mx, y: from.y }, { x: mx, y: to.y }, to],
      corner,
      cornerRadius
    );
  }
  const ax = from.x + link.out * stub;
  const dx = to.x - link.in * stub;
  const ymid = from.y + Math.sign(to.y - from.y || 1) * (rowHeight / 2);
  return ganttElbowPath(
    [
      from,
      { x: ax, y: from.y },
      { x: ax, y: ymid },
      { x: dx, y: ymid },
      { x: dx, y: to.y },
      to
    ],
    corner,
    cornerRadius
  );
}
export {
  GANTT_SCALES,
  GANTT_SCALE_NAMES,
  GANTT_TIERS,
  GANTT_ZOOM_LIMITS,
  ganttDateAt,
  ganttDayOffset,
  ganttElbowPath,
  ganttLinkEnds,
  ganttLinkPath,
  ganttRevealPeriod,
  ganttScaleViewport,
  ganttSegmentProgress,
  ganttTierOpacity,
  ganttTierTicks,
  ganttWeekendRuns,
  ganttZoomRange,
  normalizeGanttRows,
  parseGanttDate
};
