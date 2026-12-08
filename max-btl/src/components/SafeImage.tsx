import { useState, type ImgHTMLAttributes } from "react";

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

/** Architectural image with graceful fallback if a remote asset is unavailable or 403s. */
export default function SafeImage({
  src,
  alt,
  className = "",
  fallbackLabel = "Max Building Technologies Ltd.",
  ...rest
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel}
        className={`flex items-center justify-center bg-surface border border-[var(--line)] text-mute select-none ${className}`}
      >
        <div className="px-6 py-8 text-center">
          <span className="block text-[11px] uppercase tracking-[0.14em] text-mute">
            MAX BTL · ARCHITECTURAL ARCHIVE
          </span>
          <span className="mt-2 block font-display text-xl text-ink">{fallbackLabel}</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
