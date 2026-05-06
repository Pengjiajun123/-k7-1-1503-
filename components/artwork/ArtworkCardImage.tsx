"use client";

import { useEffect, useState } from "react";
import { assetPath } from "@/lib/assetPath";

type ArtworkCardImageProps = {
  src: string;
  alt: string;
  className: string;
  fallbackText: string;
};

export function ArtworkCardImage({
  src,
  alt,
  className,
  fallbackText
}: ArtworkCardImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div className="grid min-h-36 place-items-center px-4 py-8 text-center text-sm leading-6 text-warmGray">
        {fallbackText}
      </div>
    );
  }

  return (
    <img
      src={assetPath(src)}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}
