import { Radio } from 'lucide-react';
import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  caption?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  caption,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="m-0">
      <div
        className={`relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 ${aspectClassName}`}
      >
        {hasError ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-6 text-center text-slate-200">
            <Radio className="h-8 w-8 text-amber-400" aria-hidden="true" />
            <p className="max-w-xs font-display text-sm font-medium text-white">{alt}</p>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover ${className}`}
          />
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-slate-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
