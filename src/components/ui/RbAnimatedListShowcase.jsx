import RbAnimatedList from './RbAnimatedList';

export default function RbAnimatedListShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <RbAnimatedList maxHeight={340} width={380} />
    </div>
  );
}
