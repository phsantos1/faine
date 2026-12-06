import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
  priority?: boolean;
  caption?: string;
  captionClassName?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackLabel = 'Faine Clínica de Estética',
  priority = false,
  caption,
  captionClassName = '',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`relative overflow-hidden ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-[#EEE4DD] p-8 text-center text-[#59483D]"
        >
          <span className="font-display text-2xl tracking-[0.22em] text-[#292522]">
            FAINE
          </span>
          <span className="mt-2 text-xs uppercase tracking-[0.18em] text-[#856363]">
            {fallbackLabel}
          </span>
        </div>
      )}

      {caption ? (
        <figcaption
          className={`mt-2.5 text-[11px] leading-relaxed tracking-[0.06em] text-[#7B6C66] ${captionClassName}`}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
