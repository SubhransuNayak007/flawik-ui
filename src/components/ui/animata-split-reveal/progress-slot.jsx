const cn = (...c) => c.flat(Infinity).filter(Boolean).join(" ");
function SplitRevealProgressSlot({ className, children, ...props }) {
  return <div
    className={cn(
      "pointer-events-none absolute inset-0 z-10 flex items-center justify-center",
      className
    )}
    data-split-reveal-progress=""
    {...props}
  >
      <div className="w-[min(18rem,70vw)]">{children}</div>
    </div>;
}
export {
  SplitRevealProgressSlot
};
