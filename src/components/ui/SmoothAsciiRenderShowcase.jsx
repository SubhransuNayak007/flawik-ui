import SmoothAsciiRender from './SmoothAsciiRender';

export default function SmoothAsciiRenderShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <SmoothAsciiRender
        alt="Moon Cat in ASCII"
        columns={48}
        fontSize={8}
        source={{ src: '/images/cats/moon-cat.jpg', type: 'image' }}
      />
    </div>
  );
}
