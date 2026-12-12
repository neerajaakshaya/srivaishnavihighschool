import { useState } from 'react';

interface SchoolImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SchoolImage({ src, alt, className = '', fallbackLabel }: SchoolImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-soft via-surface-container to-primary-container/50 text-primary p-4 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-[32px] text-secondary" aria-hidden="true">
          school
        </span>
        {fallbackLabel && (
          <span className="font-label text-label-sm text-on-surface-variant max-w-[20ch]">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
