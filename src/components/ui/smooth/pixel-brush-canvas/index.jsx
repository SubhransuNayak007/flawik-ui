import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { motion } from "framer-motion";
import {
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState
} from "react";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
const DEFAULT_GRID_WIDTH = 16;
const DEFAULT_GRID_HEIGHT = 16;
const DEFAULT_PIXEL_SIZE = 20;
const MAX_DEVICE_PIXEL_RATIO = 2;
const MAX_UNDO_STEPS = 50;
const GRID_LINE_WIDTH = 1;
const EMPTY_CELL_VALUE = 0;
const GRID_LINE_COLOR = "rgba(120, 120, 120, 0.35)";
const DEFAULT_PALETTE = [
  "#1f2937",
  "#686868",
  "#898989",
  "#c9c9c9",
  "#9b9b9b",
  "#8a8a8a",
  "#6f6f6f",
  "#717171",
  "#ffffff"
];
const BRUSH_OPTIONS = [
  { label: "Pencil", shortcut: "B", value: "pencil" },
  { label: "Eraser", shortcut: "E", value: "eraser" },
  { label: "Fill", shortcut: "G", value: "fill" },
  { label: "Line", value: "line" },
  { label: "Rectangle", value: "rect" }
];
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const createInitialPixels = (gridWidth, gridHeight, initial) => {
  const pixels = new Uint8Array(gridWidth * gridHeight);
  if (!initial) {
    return pixels;
  }
  for (let y = 0; y < gridHeight; y++) {
    const row = initial[y];
    if (!row) {
      continue;
    }
    for (let x = 0; x < gridWidth; x++) {
      const value = row[x];
      if (value === void 0 || value < 0) {
        continue;
      }
      pixels[y * gridWidth + x] = value + 1;
    }
  }
  return pixels;
};
const drawCell = (ctx, pixels, gridWidth, x, y, cellSize, palette, showGrid) => {
  const value = pixels[y * gridWidth + x];
  const left = x * cellSize;
  const top = y * cellSize;
  ctx.clearRect(left, top, cellSize, cellSize);
  if (value !== EMPTY_CELL_VALUE) {
    ctx.fillStyle = palette[value - 1] ?? palette[0] ?? "#000000";
    ctx.fillRect(left, top, cellSize, cellSize);
  }
  if (showGrid) {
    ctx.strokeStyle = GRID_LINE_COLOR;
    ctx.lineWidth = GRID_LINE_WIDTH;
    ctx.strokeRect(left + 0.5, top + 0.5, cellSize - 1, cellSize - 1);
  }
};
const drawRegion = (ctx, pixels, gridWidth, gridHeight, cellSize, palette, showGrid, box) => {
  const startX = Math.max(0, box.minX);
  const startY = Math.max(0, box.minY);
  const endX = Math.min(gridWidth - 1, box.maxX);
  const endY = Math.min(gridHeight - 1, box.maxY);
  for (let y = startY; y <= endY; y++) {
    for (let x = startX; x <= endX; x++) {
      drawCell(ctx, pixels, gridWidth, x, y, cellSize, palette, showGrid);
    }
  }
};
const floodFillIterative = (pixels, gridWidth, gridHeight, startX, startY, newValue) => {
  const targetValue = pixels[startY * gridWidth + startX];
  if (targetValue === newValue) {
    return null;
  }
  const stack = [{ x: startX, y: startY }];
  const box = {
    maxX: startX,
    maxY: startY,
    minX: startX,
    minY: startY
  };
  while (stack.length > 0) {
    const cell = stack.pop();
    if (!cell) {
      break;
    }
    const { x, y } = cell;
    if (x < 0 || x >= gridWidth || y < 0 || y >= gridHeight) {
      continue;
    }
    if (pixels[y * gridWidth + x] !== targetValue) {
      continue;
    }
    pixels[y * gridWidth + x] = newValue;
    box.minX = Math.min(box.minX, x);
    box.maxX = Math.max(box.maxX, x);
    box.minY = Math.min(box.minY, y);
    box.maxY = Math.max(box.maxY, y);
    stack.push(
      { x: x + 1, y },
      { x: x - 1, y },
      { x, y: y + 1 },
      { x, y: y - 1 }
    );
  }
  return box;
};
const getLineCells = (start, end) => {
  const cells = [];
  const dx = Math.abs(end.x - start.x);
  const dy = Math.abs(end.y - start.y);
  const stepX = end.x >= start.x ? 1 : -1;
  const stepY = end.y >= start.y ? 1 : -1;
  const maxSteps = Math.max(dx, dy) + 1;
  let { x, y } = start;
  let error = dx - dy;
  for (let step = 0; step < maxSteps; step++) {
    cells.push({ x, y });
    if (x === end.x && y === end.y) {
      break;
    }
    const doubledError = error * 2;
    if (doubledError > -dy) {
      error -= dy;
      x += stepX;
    }
    if (doubledError < dx) {
      error += dx;
      y += stepY;
    }
  }
  return cells;
};
const getRectOutlineCells = (start, end) => {
  const minX = Math.min(start.x, end.x);
  const maxX = Math.max(start.x, end.x);
  const minY = Math.min(start.y, end.y);
  const maxY = Math.max(start.y, end.y);
  const cells = [];
  for (let x = minX; x <= maxX; x++) {
    cells.push({ x, y: minY });
    if (maxY !== minY) {
      cells.push({ x, y: maxY });
    }
  }
  for (let y = minY; y <= maxY; y++) {
    cells.push({ x: minX, y });
    if (maxX !== minX) {
      cells.push({ x: maxX, y });
    }
  }
  return cells;
};
const getCellFromPoint = (clientX, clientY, rect, gridWidth, gridHeight, cellSize) => {
  const scaleX = rect.width / (gridWidth * cellSize) || 1;
  const scaleY = rect.height / (gridHeight * cellSize) || 1;
  const rawX = (clientX - rect.left) / scaleX;
  const rawY = (clientY - rect.top) / scaleY;
  return {
    x: clamp(Math.floor(rawX / cellSize), 0, gridWidth - 1),
    y: clamp(Math.floor(rawY / cellSize), 0, gridHeight - 1)
  };
};
const describeValue = (value, palette) => value === EMPTY_CELL_VALUE ? "empty" : palette[value - 1] ?? "unknown color";
const ToolPalette = ({
  brush,
  colorIndex,
  onSelectBrush,
  onSelectColor,
  palette
}) => {
  const shouldReduceMotion = useHydrationSafeReducedMotion();
  const brushIndicatorId = `pixel-brush-tool-${useId()}`;
  return <div className="flex flex-wrap items-center pointer-coarse:justify-center gap-3">
      <fieldset
    aria-label="Color palette"
    className="m-0 flex min-w-0 flex-wrap items-center pointer-coarse:justify-center gap-1.5 pointer-coarse:gap-3 border-0 p-0 pointer-coarse:p-1.5 pointer-coarse:max-sm:max-w-50"
  >
        {palette.map((hex, index) => {
    const isSelected = index === colorIndex;
    return <button
      aria-label={`Select color ${index + 1}: ${hex}`}
      aria-pressed={isSelected}
      className={cn(
        "pointer-coarse:after:-translate-1/2 relative flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full pointer-coarse:after:absolute pointer-coarse:after:top-1/2 pointer-coarse:after:left-1/2 pointer-coarse:after:size-(--sui-control)",
        "shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12)] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.16)]",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      )}
      key={`${hex}-${index}`}
      onClick={() => onSelectColor(index)}
      style={{ backgroundColor: hex }}
      type="button"
    >
              {isSelected && // A brand ring around a swatch fights the colour the swatch is
    // showing. The selection halo is neutral chrome instead — the
    // gap-then-ring every colour picker uses — so it reads the same
    // against every hue in the palette.
    <motion.span
      animate={{ opacity: 1, scale: 1 }}
      aria-hidden="true"
      className="absolute inset-0 rounded-full ring-2 ring-foreground ring-offset-2 ring-offset-background"
      initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
      transition={shouldReduceMotion ? { duration: 0 } : { bounce: 0.1, duration: 0.25, type: "spring" }}
    />}
            </button>;
  })}
      </fieldset>
      {
    /* Tool selection borrows the language of `Tabs`: the whole
       group is a recessed track and the active tool is a solid chip raised
       out of it, which reads instantly at this size without any fill. */
  }
      <fieldset
    aria-label="Brush tools"
    className="m-0 flex items-center gap-0.5 rounded-lg border-0 bg-foreground/[0.05] p-1 dark:bg-foreground/[0.09]"
  >
        {BRUSH_OPTIONS.map((option) => {
    const isActive = option.value === brush;
    return <button
      aria-label={option.shortcut ? `${option.label} tool (shortcut ${option.shortcut})` : `${option.label} tool`}
      aria-pressed={isActive}
      className={cn(
        "relative pointer-coarse:min-h-(--sui-control) cursor-pointer rounded-md px-2.5 py-1.5 font-medium text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background",
        "transition-colors duration-150 ease-out",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background",
        isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
      )}
      key={option.value}
      onClick={() => onSelectBrush(option.value)}
      type="button"
    >
              {isActive && <motion.span
      aria-hidden="true"
      className="absolute inset-0 rounded-md bg-background shadow-[0_0_0_1px_rgb(0_0_0/0.07),0_1px_2px_rgb(0_0_0/0.08)] dark:bg-foreground/[0.14] dark:shadow-[0_0_0_1px_rgb(255_255_255/0.10)]"
      layoutId={brushIndicatorId}
      transition={shouldReduceMotion ? { duration: 0 } : { bounce: 0.1, duration: 0.25, type: "spring" }}
    />}
              <span className="relative">{option.label}</span>
            </button>;
  })}
      </fieldset>
    </div>;
};
const PixelBrushCanvas = ({
  brush,
  className,
  color,
  grid = false,
  height = DEFAULT_GRID_HEIGHT,
  initial,
  onBrushChange,
  onChange,
  onColorChange,
  palette = DEFAULT_PALETTE,
  pixelSize = DEFAULT_PIXEL_SIZE,
  ref,
  showTools = true,
  width = DEFAULT_GRID_WIDTH
}) => {
  const canvasRef = useRef(null);
  const wrapperRef = useRef(null);
  const instructionsId = useId();
  const pixelsRef = useRef(
    createInitialPixels(width, height, initial)
  );
  const undoStackRef = useRef([]);
  const isPaintingRef = useRef(false);
  const lastPaintedRef = useRef(null);
  const dragStartRef = useRef(null);
  const anchorRef = useRef(null);
  const [internalColor, setInternalColor] = useState(color ?? 0);
  const [internalBrush, setInternalBrush] = useState(
    brush ?? "pencil"
  );
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [announcement, setAnnouncement] = useState("");
  useEffect(() => {
    if (color !== void 0) {
      setInternalColor(color);
    }
  }, [color]);
  useEffect(() => {
    if (brush !== void 0) {
      setInternalBrush(brush);
    }
  }, [brush]);
  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    if (pixelsRef.current.length !== width * height) {
      pixelsRef.current = createInitialPixels(width, height, initial);
      undoStackRef.current = [];
    }
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DEVICE_PIXEL_RATIO);
    const cssWidth = width * pixelSize;
    const cssHeight = height * pixelSize;
    canvas.style.width = `${cssWidth}px`;
    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssHeight * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawRegion(
      ctx,
      pixelsRef.current,
      width,
      height,
      pixelSize,
      palette,
      grid,
      {
        maxX: width - 1,
        maxY: height - 1,
        minX: 0,
        minY: 0
      }
    );
  }, [width, height, pixelSize, palette, grid, initial]);
  const redrawRegion = useCallback(
    (box) => {
      const ctx = canvasRef.current?.getContext("2d");
      if (!ctx) {
        return;
      }
      drawRegion(
        ctx,
        pixelsRef.current,
        width,
        height,
        pixelSize,
        palette,
        grid,
        box
      );
    },
    [width, height, pixelSize, palette, grid]
  );
  const notifyChange = useCallback(() => {
    onChange?.(pixelsRef.current.slice());
  }, [onChange]);
  const pushUndoSnapshot = useCallback(() => {
    const stack = undoStackRef.current;
    if (stack.length >= MAX_UNDO_STEPS) {
      stack.shift();
    }
    stack.push(pixelsRef.current.slice());
  }, []);
  const announceFocusedCell = (x, y) => {
    const value = pixelsRef.current[y * width + x];
    setAnnouncement(
      `Column ${x + 1}, row ${y + 1}. Color: ${describeValue(value, palette)}.`
    );
  };
  const setCellValue = (x, y, value) => {
    if (pixelsRef.current[y * width + x] === value) {
      return false;
    }
    pixelsRef.current[y * width + x] = value;
    redrawRegion({ maxX: x, maxY: y, minX: x, minY: y });
    return true;
  };
  const commitCells = (cells, value) => {
    pushUndoSnapshot();
    let changed = false;
    const box = { maxX: -1, maxY: -1, minX: width, minY: height };
    for (const cell of cells) {
      if (cell.x < 0 || cell.x >= width || cell.y < 0 || cell.y >= height) {
        continue;
      }
      if (pixelsRef.current[cell.y * width + cell.x] === value) {
        continue;
      }
      pixelsRef.current[cell.y * width + cell.x] = value;
      changed = true;
      box.minX = Math.min(box.minX, cell.x);
      box.minY = Math.min(box.minY, cell.y);
      box.maxX = Math.max(box.maxX, cell.x);
      box.maxY = Math.max(box.maxY, cell.y);
    }
    if (changed) {
      redrawRegion(box);
      notifyChange();
    } else {
      undoStackRef.current.pop();
    }
  };
  const applyFillAt = (x, y) => {
    pushUndoSnapshot();
    const box = floodFillIterative(
      pixelsRef.current,
      width,
      height,
      x,
      y,
      internalColor + 1
    );
    if (box) {
      redrawRegion(box);
      notifyChange();
    } else {
      undoStackRef.current.pop();
    }
  };
  const clear = useCallback(() => {
    pushUndoSnapshot();
    pixelsRef.current.fill(EMPTY_CELL_VALUE);
    redrawRegion({ maxX: width - 1, maxY: height - 1, minX: 0, minY: 0 });
    notifyChange();
  }, [width, height, pushUndoSnapshot, redrawRegion, notifyChange]);
  const undo = useCallback(() => {
    const snapshot = undoStackRef.current.pop();
    if (!snapshot) {
      return;
    }
    pixelsRef.current = snapshot;
    redrawRegion({ maxX: width - 1, maxY: height - 1, minX: 0, minY: 0 });
    notifyChange();
  }, [width, height, redrawRegion, notifyChange]);
  useImperativeHandle(
    ref,
    () => ({
      clear,
      getPixels: () => pixelsRef.current.slice(),
      toDataURL: () => canvasRef.current?.toDataURL() ?? "",
      undo
    }),
    [clear, undo]
  );
  const selectBrush = (next) => {
    setInternalBrush(next);
    anchorRef.current = null;
    onBrushChange?.(next);
  };
  const selectColor = (index) => {
    setInternalColor(index);
    onColorChange?.(index);
  };
  const handlePointerDown = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const cell = getCellFromPoint(
      event.clientX,
      event.clientY,
      rect,
      width,
      height,
      pixelSize
    );
    wrapperRef.current?.focus();
    setCursor(cell);
    if (internalBrush === "pencil" || internalBrush === "eraser") {
      event.currentTarget.setPointerCapture(event.pointerId);
      isPaintingRef.current = true;
      lastPaintedRef.current = null;
      pushUndoSnapshot();
      const value = internalBrush === "eraser" ? EMPTY_CELL_VALUE : internalColor + 1;
      if (setCellValue(cell.x, cell.y, value)) {
        notifyChange();
      } else {
        undoStackRef.current.pop();
      }
      lastPaintedRef.current = cell;
    } else if (internalBrush === "fill") {
      applyFillAt(cell.x, cell.y);
    } else {
      dragStartRef.current = cell;
    }
    announceFocusedCell(cell.x, cell.y);
  };
  const handlePointerMove = (event) => {
    if (!isPaintingRef.current) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const cell = getCellFromPoint(
      event.clientX,
      event.clientY,
      rect,
      width,
      height,
      pixelSize
    );
    const last = lastPaintedRef.current;
    if (last && last.x === cell.x && last.y === cell.y) {
      return;
    }
    const value = internalBrush === "eraser" ? EMPTY_CELL_VALUE : internalColor + 1;
    if (setCellValue(cell.x, cell.y, value)) {
      notifyChange();
    }
    lastPaintedRef.current = cell;
    setCursor(cell);
  };
  const handlePointerUp = (event) => {
    if (isPaintingRef.current) {
      isPaintingRef.current = false;
      lastPaintedRef.current = null;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
      return;
    }
    const start = dragStartRef.current;
    if (start && (internalBrush === "line" || internalBrush === "rect")) {
      const rect = event.currentTarget.getBoundingClientRect();
      const end = getCellFromPoint(
        event.clientX,
        event.clientY,
        rect,
        width,
        height,
        pixelSize
      );
      const cells = internalBrush === "line" ? getLineCells(start, end) : getRectOutlineCells(start, end);
      commitCells(cells, internalColor + 1);
      announceFocusedCell(end.x, end.y);
    }
    dragStartRef.current = null;
  };
  const moveCursor = (dx, dy) => {
    const nextX = clamp(cursor.x + dx, 0, width - 1);
    const nextY = clamp(cursor.y + dy, 0, height - 1);
    setCursor({ x: nextX, y: nextY });
    announceFocusedCell(nextX, nextY);
  };
  const paintAtCursor = () => {
    if (internalBrush === "pencil" || internalBrush === "eraser") {
      pushUndoSnapshot();
      const value = internalBrush === "eraser" ? EMPTY_CELL_VALUE : internalColor + 1;
      if (setCellValue(cursor.x, cursor.y, value)) {
        notifyChange();
      } else {
        undoStackRef.current.pop();
      }
      announceFocusedCell(cursor.x, cursor.y);
    } else if (internalBrush === "fill") {
      applyFillAt(cursor.x, cursor.y);
      announceFocusedCell(cursor.x, cursor.y);
    } else {
      const anchor = anchorRef.current;
      if (!anchor) {
        anchorRef.current = { x: cursor.x, y: cursor.y };
        setAnnouncement(
          `Anchor set at column ${cursor.x + 1}, row ${cursor.y + 1}. Move and press space again to finish.`
        );
        return;
      }
      const cells = internalBrush === "line" ? getLineCells(anchor, cursor) : getRectOutlineCells(anchor, cursor);
      commitCells(cells, internalColor + 1);
      anchorRef.current = null;
      announceFocusedCell(cursor.x, cursor.y);
    }
  };
  const handleKeyDown = (event) => {
    const isUndoShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "z";
    if (isUndoShortcut) {
      event.preventDefault();
      undo();
      return;
    }
    switch (event.key) {
      case "ArrowUp": {
        event.preventDefault();
        moveCursor(0, -1);
        return;
      }
      case "ArrowDown": {
        event.preventDefault();
        moveCursor(0, 1);
        return;
      }
      case "ArrowLeft": {
        event.preventDefault();
        moveCursor(-1, 0);
        return;
      }
      case "ArrowRight": {
        event.preventDefault();
        moveCursor(1, 0);
        return;
      }
      case " ":
      case "Spacebar": {
        event.preventDefault();
        paintAtCursor();
        return;
      }
      default:
        break;
    }
    const lowerKey = event.key.toLowerCase();
    if (lowerKey === "e") {
      selectBrush("eraser");
    } else if (lowerKey === "b") {
      selectBrush("pencil");
    } else if (lowerKey === "g") {
      selectBrush("fill");
    }
  };
  return <div className={cn("inline-flex max-w-full flex-col gap-3", className)}>
      <div className="inline-block rounded-lg border border-border bg-muted/40 p-2">
        {
    /* biome-ignore lint/a11y/noNoninteractiveElementInteractions: role="application" is the keyboard-operable pixel grid; no semantic element models 2D arrow-key navigation */
  }
        <div
    aria-describedby={instructionsId}
    aria-label="Pixel art drawing canvas"
    className="focus-ring relative inline-block max-w-full rounded-sm outline-none"
    onKeyDown={handleKeyDown}
    ref={wrapperRef}
    role="application"
    tabIndex={0}
  >
          {
    /* biome-ignore lint/a11y/noAriaHiddenOnFocusable: The canvas has no tab stop. Its parent owns focus, keyboard controls and announcements. */
  }
          <canvas
    aria-hidden="true"
    className="block h-auto max-w-full touch-none rounded-sm"
    onPointerDown={handlePointerDown}
    onPointerLeave={handlePointerUp}
    onPointerMove={handlePointerMove}
    onPointerUp={handlePointerUp}
    ref={canvasRef}
  />
          <div
    aria-hidden="true"
    className="pointer-events-none absolute border-2 border-brand"
    style={{
      height: `${100 / height}%`,
      left: `${cursor.x / width * 100}%`,
      top: `${cursor.y / height * 100}%`,
      width: `${100 / width}%`
    }}
  />
          <span className="sr-only" id={instructionsId}>
            Use the arrow keys to move and Space to apply the selected tool.
          </span>
          <span aria-live="polite" className="sr-only">
            {announcement}
          </span>
        </div>
      </div>
      {showTools ? <ToolPalette
    brush={internalBrush}
    colorIndex={internalColor}
    onSelectBrush={selectBrush}
    onSelectColor={selectColor}
    palette={palette}
  /> : null}
    </div>;
};
var stdin_default = PixelBrushCanvas;
export {
  stdin_default as default
};
