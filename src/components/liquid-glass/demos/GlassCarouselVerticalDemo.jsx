import React from 'react';
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '../glass-carousel';

const Watermelon = ({ wall, table, plate }) => (
  <div className={`relative size-full ${wall}`}>
    <span className={`absolute inset-x-0 bottom-0 h-[30%] ${table}`} />
    <span className={`absolute bottom-[19%] left-[14%] h-[10%] w-[72%] rounded-[50%] ${plate}`} />
    <span className="absolute bottom-[24%] left-[11%] aspect-[2/1] w-[78%]">
      <span className="absolute inset-0 rounded-b-full bg-[#1F6B3F]" />
      <span className="absolute inset-x-[3%] top-0 bottom-[6%] rounded-b-full bg-[#7DB85A]" />
      <span className="absolute inset-x-[5.5%] top-0 bottom-[11%] rounded-b-full bg-[#F7F3E3]" />
      <span className="absolute inset-x-[8%] top-0 bottom-[16%] rounded-b-full bg-[#E0383E]" />
      <span className="absolute top-[24%] left-[23.7%] h-[9%] w-[3%] rounded-full bg-[#1B1B1D]" />
      <span className="absolute top-[45%] left-[34.2%] h-[9%] w-[3%] rounded-full bg-[#1B1B1D]" />
      <span className="absolute top-[52.5%] left-[48.5%] h-[9%] w-[3%] rounded-full bg-[#1B1B1D]" />
      <span className="absolute top-[45%] left-[62.8%] h-[9%] w-[3%] rounded-full bg-[#1B1B1D]" />
      <span className="absolute top-[24%] left-[73.3%] h-[9%] w-[3%] rounded-full bg-[#1B1B1D]" />
      <span className="absolute top-[17%] left-[37.8%] h-[9%] w-[3%] rounded-full bg-[#1B1B1D]" />
      <span className="absolute top-[25.5%] left-[48.5%] h-[9%] w-[3%] rounded-full bg-[#1B1B1D]" />
      <span className="absolute top-[17%] left-[59.2%] h-[9%] w-[3%] rounded-full bg-[#1B1B1D]" />
    </span>
  </div>
);

const BACKDROPS = [
  { wall: 'bg-[#F6EDDC]', table: 'bg-[#EADCC2]', plate: 'bg-[#FBF7EC]' },
  { wall: 'bg-[#B5302F]', table: 'bg-[#9E2828]', plate: 'bg-[#CC4A45]' },
  { wall: 'bg-[#CFE5EE]', table: 'bg-[#B9D5E1]', plate: 'bg-[#E8F3F7]' },
  { wall: 'bg-[#26262A]', table: 'bg-[#1B1B1D]', plate: 'bg-[#3A3A3F]' },
  { wall: 'bg-[#F4D58D]', table: 'bg-[#E8C26E]', plate: 'bg-[#FAE6B4]' },
  { wall: 'bg-[#0F3D26]', table: 'bg-[#0B301E]', plate: 'bg-[#1B5236]' },
  { wall: 'bg-[#F7CFCB]', table: 'bg-[#EFBAB5]', plate: 'bg-[#FBE3E0]' },
];

export function GlassCarouselVerticalDemo() {
  return (
    <div className="flex h-[32rem] w-full items-center justify-center overflow-hidden">
      <GlassCarousel
        orientation="vertical"
        aria-label="Not just a fruit"
        interval={3000}
        defaultPage={2}
        height="100%"
        slideSize="min(60cqh, 280px, calc(100cqw - 52px))"
        className="max-w-[24.5rem]"
      >
        <GlassCarouselSlides bend>
          {BACKDROPS.map((backdrop, i) => (
            <GlassCarouselItem key={i}>
              <article className="grid size-full grid-rows-[minmax(0,1fr)_auto] gap-3">
                <div className="overflow-hidden rounded-[20px]">
                  <Watermelon {...backdrop} />
                </div>
                <div className="grid gap-y-px px-1">
                  <h4 className="truncate text-[13px] leading-[1.1] font-medium text-neutral-900 dark:text-white">
                    Watermelon
                  </h4>
                  <p className="truncate text-xs leading-[1.4] text-neutral-500 dark:text-neutral-400">
                    Not just a fruit
                  </p>
                </div>
              </article>
            </GlassCarouselItem>
          ))}
        </GlassCarouselSlides>
        <GlassCarouselControls />
      </GlassCarousel>
    </div>
  );
}
