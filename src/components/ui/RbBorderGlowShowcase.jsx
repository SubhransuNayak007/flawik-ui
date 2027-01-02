import RbBorderGlow from './RbBorderGlow';

export default function RbBorderGlowShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <RbBorderGlow animated className="w-full max-w-[340px]">
        <div className="p-6 text-white">
          <p className="text-[16px] font-semibold">Move near the edge</p>
          <p className="mt-2 text-[13px] text-white/65">
            A radial glow tracks your pointer angle along the card rim while staying within the library palette.
          </p>
        </div>
      </RbBorderGlow>
    </div>
  );
}
