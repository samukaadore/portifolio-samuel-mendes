"use client";

import Image from "next/image";
import { useState } from "react";

type ImageWithFallbackProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  fallbackClassName?: string;
  sizes?: string;
  priority?: boolean;
};

export default function ImageWithFallback({
  src,
  alt,
  className = "",
  imageClassName = "",
  fallbackClassName = "bg-gradient-to-br from-primary/20 to-secondary/10",
  sizes,
  priority,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`absolute inset-0 ${fallbackClassName} ${className}`}
        aria-label={alt}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes ?? "100vw"}
      priority={priority}
      className={`object-cover ${imageClassName}`}
      onError={() => setHasError(true)}
    />
  );
}
