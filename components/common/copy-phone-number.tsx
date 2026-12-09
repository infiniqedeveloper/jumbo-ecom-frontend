"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

import { cn } from "@/lib/utils";

interface IProps {
  contactNo?: string | null;
  className?: string;
}

const COPIED_DURATION_MS = 2000;

export default function CopyPhoneNumber({ contactNo, className }: IProps) {
  const phone = contactNo?.trim() ?? "";
  const [isCopied, setIsCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  if (!phone) return null;

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(phone);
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
    <div className={cn("flex min-w-0 items-center gap-1.5", className)}>
      <span className="truncate text-sm text-muted-foreground">{phone}</span>
      <button
        type="button"
        className="inline-flex size-5 shrink-0 cursor-pointer items-center justify-center text-brand-secondary"
        aria-label={isCopied ? "Copied" : "Copy phone number"}
        data-stop-row-click
        onClick={(event) => {
          event.stopPropagation();
          void copyPhone();
        }}
        onPointerDown={(event) => event.stopPropagation()}
      >
        {isCopied ? (
          <Check className="size-3.5" aria-hidden />
        ) : (
          <Copy className="size-3.5" aria-hidden />
        )}
      </button>
    </div>
  );
}
