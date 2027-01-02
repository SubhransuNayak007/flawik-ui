import RbCircularCarousel from './RbCircularCarousel';

export default function RbCircularCarouselShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="h-[340px] w-full max-w-[600px]">
        <RbCircularCarousel cardWidth={140} gap={18} />
      </div>
    </div>
  );
}
