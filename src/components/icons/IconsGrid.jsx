import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { getMotion, playMotion } from './iconMotion';
import { scaleSvgBody } from './iconSnippets';
import { sanitizeSvg } from './sanitizeSvg';

const OVERSCAN_ROWS = 4;

/* Tactile Flawik specimen plate: elevated card inside the recessed stage,
   soft shadow + hairline rim, lift on hover, springy active ring, and
   live WAAPI playback for animated icons. Shift-click copies raw SVG. */
const IconTile = React.memo(function IconTile({
  icon,
  set,
  size,
  strokeWidth,
  stroked,
  color,
  selected,
  isCopied,
  onSelect,
  onQuickCopy,
}) {
  const svgRef = useRef(null);
  const toggleRef = useRef(false);
  const motion = useMemo(() => getMotion(icon.name), [icon.name]);

  const body = useMemo(() => {
    const raw =
      !stroked || strokeWidth === set.defaultStrokeWidth
        ? icon.body
        : scaleSvgBody(icon.body, set.defaultStrokeWidth, strokeWidth, true);
    return sanitizeSvg(raw);
  }, [icon.body, set.defaultStrokeWidth, strokeWidth, stroked]);

  const handlePlay = () => {
    if (!motion || !svgRef.current) return;
    if (motion.trigger === 'toggle') {
      toggleRef.current = !toggleRef.current;
      playMotion(svgRef.current, icon.name, { on: toggleRef.current });
    } else {
      playMotion(svgRef.current, icon.name);
    }
  };

  return (
    <button
      type="button"
      onClick={(e) => {
        if (e.shiftKey) onQuickCopy?.(icon);
        else onSelect(icon);
      }}
      onPointerEnter={handlePlay}
      onFocus={handlePlay}
      title={`${icon.name} — Click to inspect, Shift+Click to copy SVG`}
      aria-label={`${icon.name}${motion ? ` (animated: ${motion.label})` : ''}`}
      aria-pressed={selected}
      className={`group relative flex h-full w-full cursor-pointer flex-col items-center justify-between rounded-[18px] border p-2 text-center [contain:layout_style_paint] transition-[transform,box-shadow,border-color,background-color] duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] sm:rounded-[22px] sm:p-2.5 ${
        selected
          ? 'border-[var(--component-accent,#007aff)] bg-[var(--surface)] shadow-[0_10px_28px_-14px_rgba(0,122,255,0.45),inset_0_1px_0_rgba(255,255,255,0.2)]'
          : 'border-[var(--border)] bg-[var(--surface)] shadow-[0_4px_14px_-10px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.12)] hover:border-[var(--border-strong)] hover:shadow-[0_12px_26px_-14px_rgba(0,0,0,0.28)]'
      }`}
    >
      {/* Top corner indicator */}
      <div className="flex h-3 w-full items-center justify-end">
        {isCopied ? (
          <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[var(--component-accent,#007aff)]">
            <Check className="h-3 w-3" aria-hidden="true" />
          </span>
        ) : motion ? (
          <span
            className="text-[var(--component-accent,#007aff)] opacity-85 transition-opacity group-hover:opacity-100"
            title={`Animated: ${motion.label}`}
            aria-hidden="true"
          >
            <Sparkles className="h-3 w-3" />
          </span>
        ) : null}
      </div>

      {/* Centered optical icon plate */}
      <div className="flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 motion-reduce:group-hover:scale-100">
        <svg
          ref={svgRef}
          xmlns="http://www.w3.org/2000/svg"
          width={Math.min(size, 42)}
          height={Math.min(size, 42)}
          viewBox={icon.viewBox || set.viewBox || '0 0 24 24'}
          fill="none"
          style={{ color: set.multicolor ? undefined : color }}
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: body }}
        />
      </div>

      {/* Quiet mono name */}
      <span className="w-full truncate px-0.5 font-mono text-[10.5px] leading-tight text-[var(--text-subtle)] transition-colors group-hover:text-[var(--text-primary)]">
        {isCopied ? 'Copied SVG' : icon.base}
      </span>
    </button>
  );
});

export default function IconsGrid({
  icons,
  set,
  size,
  strokeWidth,
  stroked,
  color,
  selectedName,
  copiedName,
  onSelect,
  onQuickCopy,
}) {
  const scrollerRef = useRef(null);
  const rafRef = useRef(0);
  const [viewport, setViewport] = useState({ width: 880, height: 600 });
  const [scrollTop, setScrollTop] = useState(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return undefined;

    const measure = () => {
      setViewport((prev) =>
        prev.width === el.clientWidth && prev.height === el.clientHeight
          ? prev
          : { width: el.clientWidth, height: el.clientHeight }
      );
    };
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleScroll = () => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const el = scrollerRef.current;
      if (el) setScrollTop(el.scrollTop);
    });
  };

  useEffect(() => {
    const el = scrollerRef.current;
    if (el) el.scrollTop = 0;
  }, [set?.id, icons.length]);

  const isCompact = viewport.width < 520;
  const minTile = isCompact ? 88 : 112;
  const tileHeight = isCompact ? 96 : 112;
  const gap = isCompact ? 8 : 12;
  const padX = isCompact ? 12 : 20;

  const innerWidth = Math.max(minTile, viewport.width - padX * 2);
  const cols = Math.max(2, Math.floor((innerWidth + gap) / (minTile + gap)));
  const rowStride = tileHeight + gap;
  const totalRows = Math.ceil(icons.length / cols);
  const totalHeight = Math.max(0, totalRows * rowStride - gap);

  const startRow = Math.max(0, Math.floor(scrollTop / rowStride) - OVERSCAN_ROWS);
  const endRow = Math.min(
    totalRows,
    Math.ceil((scrollTop + viewport.height) / rowStride) + OVERSCAN_ROWS
  );

  const visibleRows = [];
  for (let r = startRow; r < endRow; r++) {
    const start = r * cols;
    visibleRows.push({
      rowIndex: r,
      items: icons.slice(start, start + cols),
    });
  }

  return (
    <div
      ref={scrollerRef}
      onScroll={handleScroll}
      style={{ paddingLeft: padX, paddingRight: padX }}
      className="h-full w-full overflow-y-auto pb-36 pt-3 [overflow-anchor:none] sm:pb-28 sm:pt-5"
    >
      <div className="relative w-full" style={{ height: totalHeight }}>
        {visibleRows.map(({ rowIndex, items }) => (
          <div
            key={rowIndex}
            className="absolute inset-x-0 grid [contain:layout_style]"
            style={{
              top: 0,
              height: tileHeight,
              transform: `translate3d(0, ${rowIndex * rowStride}px, 0)`,
              gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
              gap,
            }}
          >
            {items.map((icon) => (
              <IconTile
                key={icon._sourceId ? `${icon._sourceId}:${icon.name}` : icon.name}
                icon={icon}
                set={icon._set || set}
                size={size}
                strokeWidth={strokeWidth}
                stroked={icon._style ? Boolean(icon._style.stroked) : stroked}
                color={color}
                selected={selectedName === icon.name}
                isCopied={copiedName === icon.name}
                onSelect={onSelect}
                onQuickCopy={onQuickCopy}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
