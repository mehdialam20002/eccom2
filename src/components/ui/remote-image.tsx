"use client";

import { useState } from "react";

type RemoteImageProps = {
  src: string;
  alt: string;
  className?: string;
};

const FALLBACK_IMAGE = "/fallback-fashion.svg";

export function RemoteImage({ src, alt, className = "" }: RemoteImageProps) {
  const [imageSource, setImageSource] = useState(src);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imageSource}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setImageSource(FALLBACK_IMAGE)}
    />
  );
}
