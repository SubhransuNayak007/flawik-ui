const cn = (...c) => c.flat(Infinity).filter(Boolean).join(" ");
function SplitRevealProgressCount({
  loaded,
  total,
  foregroundColor,
  className
}) {
  return <p
    className={cn(
      "mt-3 text-center text-[13px] font-medium tabular-nums tracking-[0.12em]",
      className
    )}
    style={{ color: `color-mix(in srgb, ${foregroundColor} 45%, transparent)` }}
  >
      {String(loaded).padStart(2, "0")}
      <span style={{ color: `color-mix(in srgb, ${foregroundColor} 20%, transparent)` }}> / </span>
      {String(total).padStart(2, "0")}
    </p>;
}
export {
  SplitRevealProgressCount
};
