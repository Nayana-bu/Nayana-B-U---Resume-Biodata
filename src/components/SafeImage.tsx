import { useState } from 'react';
import { FolderOpen } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  initials?: string;
  variant?: 'portrait' | 'project';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  initials,
  variant = 'project',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    if (variant === 'portrait') {
      const displayInitials =
        initials ||
        (fallbackLabel
          ? fallbackLabel
              .split(/\s+/)
              .filter(Boolean)
              .slice(0, 2)
              .map((w) => w[0]?.toUpperCase() ?? '')
              .join('')
          : 'NB');

      return (
        <div
          role="img"
          aria-label={alt}
          className={`flex flex-col items-center justify-center bg-[#111827] text-white select-none ${className}`}
        >
          <span className="font-display text-5xl sm:text-6xl font-semibold tracking-tight text-white/95">
            {displayInitials}
          </span>
          {fallbackLabel && (
            <span className="mt-3 text-xs text-slate-300 px-4 text-center">
              {fallbackLabel}
            </span>
          )}
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#ECEFF4] to-[#E2E7F0] text-ink-muted ${className}`}
      >
        <FolderOpen className="w-10 h-10 opacity-40" aria-hidden="true" />
        {fallbackLabel && (
          <span className="mt-3 text-xs font-medium text-ink-secondary px-4 text-center">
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
