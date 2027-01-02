import React, { createContext, useContext, useState } from "react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const ChartContext = createContext(null);

export function ChartContainer({ config = {}, className, children, ...props }) {
  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-slot="chart"
        className={cx(
          "flex w-full flex-col gap-3 rounded-xl border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-4 text-xs text-[var(--text-primary,#0A0A0A)]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </ChartContext.Provider>
  );
}

export function ChartTooltip({ label, value, active = false, className }) {
  if (!active) return null;
  return (
    <div
      data-slot="chart-tooltip"
      className={cx(
        "inline-flex items-center gap-2 rounded-md border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] px-2.5 py-1 text-xs shadow-[var(--shadow-sm)]",
        className
      )}
    >
      <span className="text-[var(--text-secondary,#525252)]">{label}</span>
      <span className="font-semibold tabular-nums text-[var(--text-primary,#0A0A0A)]">
        {value}
      </span>
    </div>
  );
}

export function ChartLegend({ className, ...props }) {
  const ctx = useContext(ChartContext);
  const entries = Object.entries(ctx?.config || {});
  if (!entries.length) return null;

  return (
    <div
      data-slot="chart-legend"
      className={cx("flex flex-wrap items-center justify-center gap-4 pt-1", className)}
      {...props}
    >
      {entries.map(([key, item]) => (
        <div key={key} className="flex items-center gap-1.5 text-xs text-[var(--text-secondary,#525252)]">
          <span
            className="size-2 shrink-0 rounded-[2px]"
            style={{ backgroundColor: item.color || "var(--component-accent-fill,#0071EB)" }}
          />
          <span>{item.label || key}</span>
        </div>
      ))}
    </div>
  );
}

export function ChartBar({ data = [], config = {}, height = 160, className }) {
  const [hovered, setHovered] = useState(null);
  const maxVal = Math.max(
    1,
    ...data.map((d) => Math.max(Number(d.primary || 0), Number(d.secondary || 0)))
  );

  const primaryColor = config.primary?.color || "var(--component-accent-fill, #0071EB)";
  const secondaryColor = config.secondary?.color || "var(--border-strong, #D4D4D4)";

  return (
    <ChartContainer config={config} className={className}>
      <div className="flex min-h-6 items-center justify-between">
        <span className="text-xs font-semibold text-[var(--text-primary,#0A0A0A)]">
          Daily readings
        </span>
        <ChartTooltip
          active={hovered !== null}
          label={hovered?.label}
          value={
            hovered
              ? `${hovered.primary}${hovered.secondary !== undefined ? ` / ${hovered.secondary}` : ""}`
              : ""
          }
        />
      </div>

      <svg
        viewBox={`0 0 ${Math.max(1, data.length) * 56} ${height}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Bar chart"
      >
        {data.map((item, idx) => {
          const xBase = idx * 56 + 10;
          const barW = 14;
          const pH = (Number(item.primary || 0) / maxVal) * (height - 28);
          const sH = (Number(item.secondary || 0) / maxVal) * (height - 28);
          return (
            <g
              key={item.label}
              onMouseEnter={() => setHovered(item)}
              onMouseLeave={() => setHovered(null)}
              className="cursor-pointer"
            >
              <rect
                x={xBase}
                y={height - 22 - pH}
                width={barW}
                height={Math.max(2, pH)}
                rx="3"
                fill={primaryColor}
                opacity={hovered && hovered.label !== item.label ? 0.4 : 1}
              />
              {item.secondary !== undefined && (
                <rect
                  x={xBase + barW + 4}
                  y={height - 22 - sH}
                  width={barW}
                  height={Math.max(2, sH)}
                  rx="3"
                  fill={secondaryColor}
                  opacity={hovered && hovered.label !== item.label ? 0.4 : 1}
                />
              )}
              <text
                x={xBase + (item.secondary !== undefined ? barW + 2 : barW / 2)}
                y={height - 6}
                textAnchor="middle"
                fill="var(--text-subtle, #737373)"
                fontSize="10"
              >
                {item.label}
              </text>
            </g>
          );
        })}
      </svg>

      <ChartLegend />
    </ChartContainer>
  );
}

export default ChartContainer;
