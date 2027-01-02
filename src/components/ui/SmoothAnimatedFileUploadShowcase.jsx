import SmoothAnimatedFileUpload from './SmoothAnimatedFileUpload';

export default function SmoothAnimatedFileUploadShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <SmoothAnimatedFileUpload
        accept="image/*,.md,.json"
        className="max-w-sm"
        maxSize={5 * 1024 * 1024}
        onFilesSelected={() => {}}
      />
    </div>
  );
}
