import { useState } from 'react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallback?: string;
}

export function ImageWithFallback({ src, alt, fallback, ...props }: ImageWithFallbackProps) {
  const [error, setError] = useState(false);

  if (error) {
    return fallback ? (
      <img src={fallback} alt={alt} {...props} />
    ) : (
      <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500">
        {alt}
      </div>
    );
  }

  return <img src={src} alt={alt} onError={() => setError(true)} {...props} />;
}
