"use client";

import type { ReactNode } from "react";
import { FileText } from "lucide-react";

import CoolImage from "@/components/common/cool-image";
import CommonDialog from "@/components/common/common-dialog";

interface IProps {
  onClose: () => void;
  src?: string | null;
  title?: string;
  fileName?: string;
  children?: ReactNode;
}

function getFileKind(fileName?: string, src?: string | null) {
  const value = fileName || src || "";

  if (/\.(png|jpe?g|webp|gif|avif)(\?|$)/i.test(value)) return "image";
  if (/\.pdf(\?|$)/i.test(value)) return "pdf";
  return "other";
}

export default function PreviewDialog({
  onClose,
  src,
  title = "Preview",
  fileName,
  children,
}: IProps) {
  const kind = getFileKind(fileName, src);

  return (
    <CommonDialog
      open
      setOpen={onClose}
      title={title}
      className="sm:max-w-3xl"
      bodyClassName="p-0"
    >
      {children ? (
        <div className="max-h-[75vh] overflow-y-auto p-4">{children}</div>
      ) : !src ? (
        <div className="flex flex-col items-center justify-center gap-2 px-6 py-12 text-center">
          <FileText className="size-8 text-muted-foreground" aria-hidden />
          <p className="text-sm text-muted-foreground">No file to preview.</p>
        </div>
      ) : kind === "image" ? (
        <div className="flex max-h-[75vh] items-center justify-center bg-muted p-4">
          <CoolImage
            src={src}
            alt={title}
            width={960}
            height={720}
            unoptimized
            className="max-h-[70vh] w-auto rounded-md object-contain"
          />
        </div>
      ) : kind === "pdf" ? (
        <iframe src={src} title={title} className="h-[75vh] w-full border-0" />
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
          <FileText className="size-8 text-muted-foreground" aria-hidden />
          <p className="text-sm text-muted-foreground">
            Preview is not available for this file type.
          </p>
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer text-sm font-medium text-brand-primary"
          >
            Open file
          </a>
        </div>
      )}
    </CommonDialog>
  );
}
