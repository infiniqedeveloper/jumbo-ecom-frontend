"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

import { cn } from "@/lib/utils";

interface IProps extends Omit<ImageProps, "src" | "alt"> {
  src?: string | null;
  alt: string;
}

function getInitials(alt: string) {
  return alt
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function CoolImage({
  src,
  alt,
  className,
  fill,
  onError,
  ...props
}: IProps) {
  const [hasError, setHasError] = useState(false);
  const showFallback = !src || hasError;

  if (showFallback) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex items-center justify-center bg-muted text-xs font-medium text-muted-foreground",
          fill && "absolute inset-0",
          className,
        )}
      >
        <span className="block leading-none">{getInitials(alt)}</span>
      </div>
    );
  }

  const isRemoteOrBlob =
    typeof src === "string" &&
    (src.startsWith("blob:") ||
      src.startsWith("data:") ||
      src.startsWith("http://") ||
      src.startsWith("https://"));

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      unoptimized={isRemoteOrBlob}
      className={className}
      onError={(event) => {
        setHasError(true);
        onError?.(event);
      }}
      {...props}
    />
  );
}
