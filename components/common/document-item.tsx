"use client";

import { useState } from "react";
import { Download, Eye, FileText, Loader2, X } from "lucide-react";
import { toast } from "sonner";

import CoolImage from "@/components/common/cool-image";
import { downloadFromUrl } from "@/lib/download";
import { getErrorMessage } from "@/lib/error";
import { cn } from "@/lib/utils";

interface IProps {
  src: string;
  fileName: string;
  alt: string;
  onView?: () => void;
  showView?: boolean;
  onRemove?: () => void;
  disabled?: boolean;
  className?: string;
  variant?: "thumbnail" | "list";
  label?: string;
}

function isImageFile(fileName: string, src: string) {
  const imageName = /\.(png|jpe?g|webp|gif|avif)(\?|$)/i;

  return (
    imageName.test(fileName) ||
    src.startsWith("data:image/") ||
    imageName.test(src)
  );
}

export default function DocumentItem({
  src,
  fileName,
  alt,
  onView,
  showView = true,
  onRemove,
  disabled = false,
  className,
  variant = "thumbnail",
  label,
}: IProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const isImage = isImageFile(fileName, src);
  const displayLabel = label?.trim() || fileName;
  const canView = showView && Boolean(onView);

  const handleDownload = async () => {
    try {
      setIsDownloading(true);
      await downloadFromUrl(src, fileName);
    } catch (error) {
      toast.error("Failed to download file", {
        description: getErrorMessage(error, "Please try again."),
      });
    } finally {
      setIsDownloading(false);
    }
  };

  if (variant === "list") {
    return (
      <div
        className={cn(
          "flex min-w-0 items-center gap-3 rounded-lg border border-border bg-background px-2.5 py-2",
          className,
        )}
      >
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-rose-100 bg-rose-50 text-destructive">
            <FileText className="size-4" aria-hidden />
          </span>
          <span className="min-w-0 truncate text-sm font-medium text-foreground">
            {displayLabel}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {canView ? (
            <button
              type="button"
              className="flex size-7 cursor-pointer items-center justify-center rounded-md border border-border bg-background text-foreground shadow-sm hover:bg-muted disabled:cursor-not-allowed disabled:opacity-60"
              aria-label={`View ${alt}`}
              disabled={disabled}
              onClick={onView}
            >
              <Eye className="size-3.5" aria-hidden />
            </button>
          ) : null}
          {onRemove ? (
            <button
              type="button"
              className="flex size-7 cursor-pointer items-center justify-center rounded-md border border-border bg-background text-destructive shadow-sm hover:bg-muted disabled:cursor-not-allowed disabled:opacity-60"
              aria-label={`Remove ${alt}`}
              disabled={disabled}
              onClick={onRemove}
            >
              <X className="size-3.5" aria-hidden />
            </button>
          ) : (
            <button
              type="button"
              className="flex size-7 cursor-pointer items-center justify-center rounded-md border border-border bg-background text-foreground shadow-sm hover:bg-muted disabled:cursor-not-allowed disabled:opacity-60"
              aria-label={`Download ${alt}`}
              disabled={disabled || isDownloading}
              onClick={handleDownload}
            >
              {isDownloading ? (
                <Loader2 className="size-3.5 animate-spin" aria-hidden />
              ) : (
                <Download className="size-3.5" aria-hidden />
              )}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "group relative h-10 w-16 overflow-hidden rounded-lg border border-border sm:h-14 sm:w-24 sm:rounded-xl",
        !isImage && "border-rose-100 bg-rose-50",
        className,
      )}
    >
      {isImage ? (
        <CoolImage
          src={src}
          alt={alt}
          width={96}
          height={56}
          unoptimized
          className="size-full object-cover"
        />
      ) : (
        <div className="flex size-full items-center justify-center">
          <FileText
            className="size-4 text-destructive sm:size-6"
            aria-hidden
          />
        </div>
      )}

      <div
        className={cn(
          "absolute inset-0 flex items-center justify-center gap-1 bg-zinc-400/80 transition-opacity sm:gap-2",
          "opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100",
        )}
      >
        {canView ? (
          <button
            type="button"
            className="flex size-6 cursor-pointer items-center justify-center rounded-full bg-white shadow-md disabled:cursor-not-allowed disabled:opacity-60 sm:size-8"
            aria-label={`View ${alt}`}
            disabled={disabled}
            onClick={onView}
          >
            <Eye className="size-3 text-foreground sm:size-4" aria-hidden />
          </button>
        ) : null}
        {onRemove ? (
          <button
            type="button"
            className="flex size-6 cursor-pointer items-center justify-center rounded-full bg-white text-destructive shadow-md disabled:cursor-not-allowed disabled:opacity-60 sm:size-8"
            aria-label={`Remove ${alt}`}
            disabled={disabled}
            onClick={onRemove}
          >
            <X className="size-3 sm:size-4" aria-hidden />
          </button>
        ) : (
          <button
            type="button"
            className="flex size-6 cursor-pointer items-center justify-center rounded-full bg-white shadow-md disabled:cursor-not-allowed disabled:opacity-60 sm:size-8"
            aria-label={`Download ${alt}`}
            disabled={disabled || isDownloading}
            onClick={handleDownload}
          >
            {isDownloading ? (
              <Loader2
                className="size-3 animate-spin text-foreground sm:size-4"
                aria-hidden
              />
            ) : (
              <Download
                className="size-3 text-foreground sm:size-4"
                aria-hidden
              />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
