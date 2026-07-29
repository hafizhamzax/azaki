'use client';

export default function ImagePlaceholder({ className, text = "Image Space" }) {
  return (
    <div className={`flex items-center justify-center bg-gray-200 text-gray-500 rounded-xl border-2 border-dashed border-gray-300 ${className}`}>
      <span className="font-medium text-lg">{text}</span>
    </div>
  );
}
