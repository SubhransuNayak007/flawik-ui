import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "./ShadcnCarousel";

const slides = [
  { id: 1, title: "01", note: "Miso stretches in the morning sun." },
  { id: 2, title: "02", note: "Nori inspects the empty parcel box." },
  { id: 3, title: "03", note: "Clover naps between two paperbacks." },
];

export default function ShadcnCarouselShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-xs px-10">
        <Carousel>
          <CarouselContent>
            {slides.map((slide) => (
              <CarouselItem key={slide.id}>
                <div className="flex aspect-video flex-col items-center justify-center gap-1 rounded-xl border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-5 text-center">
                  <span className="text-2xl font-semibold tabular-nums text-[var(--text-primary,#0A0A0A)]">
                    {slide.title}
                  </span>
                  <span className="text-xs text-[var(--text-secondary,#525252)]">
                    {slide.note}
                  </span>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </div>
  );
}
