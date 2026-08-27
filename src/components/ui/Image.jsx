import React, { useState } from "react";

/**
 * Image with an elegant branded gradient fallback (used when a remote
 * image is unavailable or while it loads). Lazy-loads below the fold.
 */
export default function Image({
  src,
  alt,
  className = "",
  imgClassName = "",
  fallbackIcon: Icon,
  eager = false,
  ratio = "aspect-[4/3]",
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

  return (
    <div className={`overflow-hidden ${ratio} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}