import { useEffect, useState } from 'react';

interface SafeImageProps {
  src?: string;
  alt: string;
  title?: string;
  className?: string;
  eager?: boolean;
}

export function SafeImage({
  src,
  alt,
  title,
  className = '',
  eager = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const trimmedSrc = src?.trim() || '';

  if (!trimmedSrc || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F3EFE8] via-[#EBE4D8] to-[#DFD5C5] text-[#665E55] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="52"
          height="68"
          viewBox="0 0 52 68"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mb-3 opacity-80"
          aria-hidden="true"
        >
          <rect
            x="19"
            y="4"
            width="14"
            height="10"
            rx="2"
            stroke="#9E7234"
            strokeWidth="1.6"
          />
          <rect
            x="22"
            y="14"
            width="8"
            height="5"
            stroke="#9E7234"
            strokeWidth="1.6"
          />
          <rect
            x="10"
            y="19"
            width="32"
            height="43"
            rx="5"
            fill="#FAF8F5"
            fillOpacity="0.65"
            stroke="#9E7234"
            strokeWidth="1.6"
          />
          <line
            x1="16"
            y1="32"
            x2="36"
            y2="32"
            stroke="#9E7234"
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />
          <line
            x1="19"
            y1="38"
            x2="33"
            y2="38"
            stroke="#9E7234"
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />
        </svg>
        <span className="font-display text-sm font-semibold text-[#181512] line-clamp-2">
          {title || alt}
        </span>
        <span className="mt-1 text-xs text-[#665E55]">أورزدي باك</span>
      </div>
    );
  }

  return (
    <img
      src={trimmedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
