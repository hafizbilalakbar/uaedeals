import React, { useState } from "react";

/**
 * Image with an elegant branded gradient fallback (used when a remote
 * image is unavailable or while it loads).
 *
 * Performance-aware image wrapper:
 *  - `eager` opts the image into immediate loading + high fetch priority
 *    (use for LCP / above-the-fold content only).
 *  - Default is browser-native lazy loading (`loading="lazy"`) for
 *    below-the-fold content.
 *  - Supports responsive `srcSet`/`sizes` so the browser downloads the
 *    smallest variant that fits the viewport instead of an oversized
 *    original.
 *  - Stable `ratio` container + optional `width`/`height` prevent layout
 *    shift (CLS) while images load.
 */
export default function Image({
  src,
  alt,
  className = "",
  imgClassName = "",
  fallbackIcon: Icon,
  eager = false,
  ratio = "aspect-[4/3]",
  srcSet,
  sizes,
  width,
  height,
  fetchPriority,
  loading,
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex items-center justify-center overflow-hidden ${ratio} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-green-800 via-brand-black to-brand-red-900">
          {Icon && <Icon className="h-9 w-9 text-white/60" aria-hidden="true" />}
        </div>
      </div>
    );
  }

  const imgLoading = loading || (eager ? "eager" : "lazy");
  const priority =
    fetchPriority || (eager ? "high" : "auto");

  return (
    <div className={`overflow-hidden ${ratio} ${className}`}>
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={imgLoading}
        fetchpriority={priority}
        decoding="async"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}