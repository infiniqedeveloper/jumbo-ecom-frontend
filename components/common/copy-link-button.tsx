"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Link2 } from "lucide-react";

import { cn } from "@/lib/utils";

interface IProps {
  value: string;
  label?: string;
  className?: string;
}

const COPIED_DURATION_MS = 2000;

export default function CopyLinkButton({
  value,
  label = "Copy Link",
  className,
}: IProps) {
  const [isCopied, setIsCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const copyValue = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setIsCopied(true);

      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = window.setTimeout(() => {
        setIsCopied(false);
        timeoutRef.current = null;
      }, COPIED_DURATION_MS);
    } catch {
      setIsCopied(false);
    }
  };

  return (
    <button
      type="button"
      className={cn(
        "inline-flex h-8 w-fit cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background px-3 text-xs font-medium text-foreground hover:bg-muted",
        className,
      )}
      aria-label={isCopied ? "Copied!" : label}
      onClick={() => void copyValue()}
    >
      <span className="relative size-3.5 shrink-0">
        <Link2
          className={cn(
            "absolute inset-0 size-3.5 text-brand-primary",
            isCopied && "invisible",
          )}
          aria-hidden
        />
        <Check
          className={cn(
            "absolute inset-0 size-3.5 text-brand-primary",
            !isCopied && "invisible",
          )}
          aria-hidden
        />
      </span>
      <span className="inline-grid">
        <span className={cn("col-start-1 row-start-1", isCopied && "invisible")}>
          {label}
        </span>
        <span
          className={cn(
            "col-start-1 row-start-1 text-brand-primary",
            !isCopied && "invisible",
          )}
        >
          Copied!
        </span>
      </span>
    </button>
  );
}
