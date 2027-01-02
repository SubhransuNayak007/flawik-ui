import React, { createContext, useCallback, useContext, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const CarouselContext = createContext(null);

function useCarousel() {
  const ctx = useContext(CarouselContext);
  if (!ctx) throw new Error("useCarousel must be used within a <Carousel />");
  return ctx;
}

export function Carousel({
  orientation = "horizontal",
  itemCount = 0,
  className,
  children,
  ...props
}) {
  const [index, setIndex] = useState(0);
  const [total, setTotal] = useState(itemCount);

  const count = itemCount || total;
  const canScrollPrev = index > 0;
  const canScrollNext = count > 0 && index < count - 1;

  const scrollPrev = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  const scrollNext = useCallback(() => {
    setIndex((i) => (count > 0 ? Math.min(count - 1, i + 1) : i + 1));
  }, [count]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "ArrowLeft" || (orientation === "vertical" && e.key === "ArrowUp")) {
        e.preventDefault();
        scrollPrev();
      } else if (e.key === "ArrowRight" || (orientation === "vertical" && e.key === "ArrowDown")) {
        e.preventDefault();
        scrollNext();
      }
    },
    [orientation, scrollPrev, scrollNext]
  );

  return (
    <CarouselContext.Provider
      value={{
        index,
        setTotal,
        orientation,
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
      }}
    >
      <div
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className={cx(
          "relative rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

export function CarouselContent({ className, children, ...props }) {
  const { index, orientation, setTotal } = useCarousel();
  const count = React.Children.count(children);

  React.useEffect(() => {
    setTotal(count);
  }, [count, setTotal]);

  const transform =
    orientation === "horizontal"
      ? `translate3d(-${index * 100}%, 0, 0)`
      : `translate3d(0, -${index * 100}%, 0)`;

  return (
    <div className="overflow-hidden" data-slot="carousel-content">
      <div
        className={cx(
          "flex transition-transform duration-300 ease-out",
          orientation === "vertical" && "flex-col",
          className
        )}
        style={{ transform }}
        {...props}
      >
        {children}
      </div>
    </div>
  );
}

export function CarouselItem({ className, ...props }) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cx("min-w-0 shrink-0 grow-0 basis-full", className)}
      {...props}
    />
  );
}

export function CarouselPrevious({ className, ...props }) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel();

  return (
    <button
      type="button"
      data-slot="carousel-previous"
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      aria-label="Previous slide"
      className={cx(
        "absolute inline-flex size-8 items-center justify-center rounded-full border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] text-[var(--text-primary,#0A0A0A)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:pointer-events-none disabled:opacity-40",
        orientation === "horizontal"
          ? "top-1/2 -left-11 -translate-y-1/2"
          : "-top-11 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      {...props}
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
    </button>
  );
}

export function CarouselNext({ className, ...props }) {
  const { orientation, scrollNext, canScrollNext } = useCarousel();

  return (
    <button
      type="button"
      data-slot="carousel-next"
      disabled={!canScrollNext}
      onClick={scrollNext}
      aria-label="Next slide"
      className={cx(
        "absolute inline-flex size-8 items-center justify-center rounded-full border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] text-[var(--text-primary,#0A0A0A)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:pointer-events-none disabled:opacity-40",
        orientation === "horizontal"
          ? "top-1/2 -right-11 -translate-y-1/2"
          : "-bottom-11 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      {...props}
    >
      <ArrowRight className="size-4" aria-hidden="true" />
    </button>
  );
}

export default Carousel;
