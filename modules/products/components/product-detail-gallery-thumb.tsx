"use client";

import { useEffect, useRef } from "react";

import CoolImage from "@/components/common/cool-image";
import { cn } from "@/lib/utils";

interface IProps {
  src: string;
  alt: string;
  selected: boolean;
  onSelect: () => void;
}

export default function ProductDetailGalleryThumb({
  src,
  alt,
  selected,
  onSelect,
}: IProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selected) return;

    buttonRef.current?.scrollIntoView({
      behavior: "smooth",
      inline: "nearest",
      block: "nearest",
    });
  }, [selected]);

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onSelect}
      aria-label={alt}
      aria-pressed={selected}
      className={cn(
        "size-14 shrink-0 cursor-pointer overflow-hidden border bg-muted/40 transition-colors sm:size-16",
        selected
          ? "border-brand-primary ring-2 ring-brand-primary/20"
          : "border-border hover:border-brand-primary/40",
      )}
    >
      <CoolImage
        src={src}
        alt={alt}
        width={64}
        height={64}
        className="size-full object-cover"
      />
    </button>
  );
}
