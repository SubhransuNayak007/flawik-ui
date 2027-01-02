import RbCarousel from './RbCarousel';

export default function RbCarouselShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <RbCarousel baseWidth={320} effect="cube" />
    </div>
  );
}
