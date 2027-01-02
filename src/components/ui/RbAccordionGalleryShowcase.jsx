import RbAccordionGallery from './RbAccordionGallery';

export default function RbAccordionGalleryShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="w-full max-w-[640px]">
        <RbAccordionGallery height={300} />
      </div>
    </div>
  );
}
