"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type MouseEvent,
} from "react";
import {
  LoaderCircle, Plus, Upload, X,
} from "lucide-react";

import CoolImage from "@/components/common/cool-image";
import DocumentItem from "@/components/common/document-item";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const DEFAULT_MAX_SIZE = 10 * 1024 * 1024;
const MEGABYTE = 1024 * 1024;

const DEFAULT_ACCEPT = [
  ".pdf",
  ".png",
  ".jpg",
  ".jpeg",
  ".xlsx",
  "application/pdf",
  "image/png",
  "image/jpeg",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
].join(",");

const MIME_FORMAT_LABELS: Record<string, string> = {
  "application/pdf": "PDF",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "XLSX",
  "image/gif": "GIF",
  "image/jpeg": "JPG",
  "image/png": "PNG",
  "image/webp": "WEBP",
  "image/x-icon": "ICO",
};

function getDisplayFileName(value: File | string): string {
  if (value instanceof File) return value.name;

  const segment = value.split("/").filter(Boolean).pop();
  return segment || "Document";
}

function hasUploadValue(
  value: File | string | null | undefined,
): value is File | string {
  if (value instanceof File) return true;
  return typeof value === "string" && value.trim().length > 0;
}

function getAcceptedFormats(accept: string): string {
  const formats = accept
    .split(",")
    .map((rule) => rule.trim().toLowerCase())
    .map((rule) => {
      if (rule.startsWith(".")) {
        const extension = rule.slice(1);
        return extension === "jpeg" ? "JPG" : extension.toUpperCase();
      }

      return MIME_FORMAT_LABELS[rule] ?? "";
    })
    .filter(Boolean);

  return Array.from(new Set(formats)).join(", ") || "Any file type";
}

function getSizeLabel(maxSize: number): string {
  const sizeInMb = maxSize / MEGABYTE;
  const formattedSize = Number.isInteger(sizeInMb)
    ? String(sizeInMb)
    : String(Number(sizeInMb.toFixed(1)));

  return `${formattedSize}mb`;
}

function matchesAcceptRule(file: File, accept: string): boolean {
  const rules = accept
    .split(",")
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean);

  if (!rules.length) return true;

  const fileName = file.name.toLowerCase();
  return rules.some((rule) => {
    if (rule.startsWith(".")) return fileName.endsWith(rule);
    if (rule.endsWith("/*")) return file.type.startsWith(rule.slice(0, -1));
    return file.type.toLowerCase() === rule;
  });
}

function getFileValidationError(
  file: File,
  accept: string,
  acceptedFormats: string,
  maxSize: number,
): string {
  if (!matchesAcceptRule(file, accept)) {
    return `Choose a file in this format: ${acceptedFormats}.`;
  }
  if (file.size > maxSize) {
    return `File size must be ${getSizeLabel(maxSize)} or less.`;
  }
  return "";
}

function hasSameFile(left: File, right: File): boolean {
  return (
    left.name === right.name &&
    left.size === right.size &&
    left.lastModified === right.lastModified
  );
}

interface UploadedFileCardProps {
  file: File;
  disabled: boolean;
  onRemove: () => void;
  className?: string;
}

function UploadedFileCard({
  file,
  disabled,
  onRemove,
  className,
}: UploadedFileCardProps) {
  const [src, setSrc] = useState("");

  useEffect(() => {
    if (!file.type.startsWith("image/") && !/\.(png|jpe?g|webp|gif|avif)$/i.test(file.name)) {
      return;
    }

    const reader = new FileReader();
    let isCancelled = false;

    reader.onload = () => {
      if (!isCancelled && typeof reader.result === "string") {
        setSrc(reader.result);
      }
    };
    reader.readAsDataURL(file);

    return () => {
      isCancelled = true;
      if (reader.readyState === FileReader.LOADING) reader.abort();
    };
  }, [file]);

  if (!src) return null;

  return (
    <DocumentItem
      src={src}
      fileName={file.name}
      alt={file.name}
      showView={false}
      onRemove={onRemove}
      disabled={disabled}
      className={className}
    />
  );
}

export interface ExistingUploadItem {
  id: string;
  src: string;
  fileName: string;
}

interface IProps {
  value?: File | string | null;
  files?: File[];
  existingItems?: ExistingUploadItem[];
  onChange?: (file: File | string | null) => void;
  onFilesChange?: (files: File[]) => void;
  onRemoveExisting?: (id: string) => void;
  onBlur?: () => void;
  onError?: (message: string) => void;
  name?: string;
  accept?: string;
  formatLabel?: string;
  multiple?: boolean;
  maxSize?: number;
  error?: string;
  disabled?: boolean;
  isUploading?: boolean;
  className?: string;
  listClassName?: string;
  itemClassName?: string;
  variant?: "default" | "avatar";
  alt?: string;
}

const fileActionClassName =
  "h-7 gap-1 rounded-md border px-2 text-xs font-medium text-foreground shadow-none hover:text-foreground";

export default function FileUpload({
  value,
  files = [],
  existingItems = [],
  onChange,
  onFilesChange,
  onRemoveExisting,
  onBlur,
  onError,
  name,
  accept = DEFAULT_ACCEPT,
  formatLabel,
  multiple = false,
  maxSize = DEFAULT_MAX_SIZE,
  error,
  disabled = false,
  isUploading = false,
  className,
  listClassName,
  itemClassName,
  variant = "default",
  alt = "Profile image",
}: IProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileError, setFileError] = useState("");
  const [filePreview, setFilePreview] = useState("");
  const hasFile = multiple ? files.length > 0 : hasUploadValue(value);
  const isDisabled = disabled || isUploading;
  const displayError = error || (onError ? "" : fileError);
  const acceptedFormats = formatLabel ?? getAcceptedFormats(accept);
  const isAvatar = variant === "avatar";
  const avatarSrc =
    value instanceof File
      ? filePreview
      : typeof value === "string"
        ? value.trim()
        : "";

  useEffect(() => {
    if (!isAvatar || !(value instanceof File)) return;

    const reader = new FileReader();
    let isCancelled = false;

    reader.onload = () => {
      if (!isCancelled && typeof reader.result === "string") {
        setFilePreview(reader.result);
      }
    };
    reader.readAsDataURL(value);

    return () => {
      isCancelled = true;
      if (reader.readyState === FileReader.LOADING) reader.abort();
    };
  }, [isAvatar, value]);

  const openFilePicker = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (isDisabled) return;
    inputRef.current?.click();
  };

  const reportFileError = (message: string) => {
    setFileError(message);
    onError?.(message);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextFiles = Array.from(event.target.files ?? []);
    event.target.value = "";

    if (!nextFiles.length) return;

    if (multiple) {
      const validFiles: File[] = [];
      const validationErrors = new Set<string>();

      nextFiles.forEach((file) => {
        const validationError = getFileValidationError(
          file,
          accept,
          acceptedFormats,
          maxSize,
        );
        if (validationError) {
          validationErrors.add(validationError);
        } else if (
          !files.some((existingFile) => hasSameFile(existingFile, file)) &&
          !validFiles.some((existingFile) => hasSameFile(existingFile, file))
        ) {
          validFiles.push(file);
        }
      });

      if (validFiles.length) {
        onFilesChange?.([...files, ...validFiles]);
      }
      reportFileError(Array.from(validationErrors).join(" "));
      onBlur?.();
      return;
    }

    const nextFile = nextFiles[0];
    const validationError = getFileValidationError(
      nextFile,
      accept,
      acceptedFormats,
      maxSize,
    );
    if (validationError) {
      reportFileError(validationError);
      onBlur?.();
      return;
    }

    reportFileError("");
    onChange?.(nextFile);
    onBlur?.();
  };

  const handleRemoveMultipleFile = (fileIndex: number) => {
    if (inputRef.current) {
      inputRef.current.value = "";
    }
    reportFileError("");
    onFilesChange?.(files.filter((_, index) => index !== fileIndex));
  };

  const handleReset = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (inputRef.current) {
      inputRef.current.value = "";
    }
    reportFileError("");
    onChange?.(null);
  };

  if (isAvatar) {
    return (
      <div className={cn("flex min-w-0 flex-col items-start gap-1", className)}>
        <input
          ref={inputRef}
          type="file"
          name={name}
          accept={accept}
          disabled={isDisabled}
          form="detached-file-upload"
          tabIndex={-1}
          className="sr-only"
          onChange={handleFileChange}
        />

        <div className="relative size-24">
          <button
            type="button"
            disabled={isDisabled}
            className={cn(
              "relative size-24 overflow-hidden rounded-full",
              isDisabled ? "cursor-not-allowed opacity-60" : "cursor-pointer",
            )}
            onClick={openFilePicker}
            aria-label={hasFile ? "Replace profile image" : "Upload profile image"}
            aria-busy={isUploading}
          >
            <CoolImage
              src={avatarSrc || null}
              alt={alt}
              fill
              sizes="96px"
              fallback="user"
              className="rounded-full object-cover"
            />
            {isUploading ? (
              <span className="absolute inset-0 flex items-center justify-center rounded-full bg-background/60">
                <LoaderCircle className="size-5 animate-spin" aria-hidden />
              </span>
            ) : null}
          </button>

          {hasFile ? (
            <button
              type="button"
              disabled={isDisabled}
              className={cn(
                "absolute -right-0.5 -bottom-0.5 flex size-6 items-center justify-center rounded-full bg-brand-primary text-white shadow-sm",
                isDisabled
                  ? "cursor-not-allowed opacity-60"
                  : "cursor-pointer hover:bg-brand-primary-hover",
              )}
              onClick={handleReset}
              aria-label="Remove profile image"
            >
              <X className="size-3.5" aria-hidden />
            </button>
          ) : (
            <button
              type="button"
              disabled={isDisabled}
              className={cn(
                "absolute -right-0.5 -bottom-0.5 flex size-7 items-center justify-center rounded-full bg-brand-primary text-white shadow-sm",
                isDisabled
                  ? "cursor-not-allowed opacity-60"
                  : "cursor-pointer hover:bg-brand-primary-hover",
              )}
              onClick={openFilePicker}
              aria-label="Upload profile image"
            >
              <Plus className="size-4" aria-hidden />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex min-w-0 flex-col gap-1", className)}>
      <input
        ref={inputRef}
        type="file"
        name={name}
        accept={accept}
        multiple={multiple}
        disabled={isDisabled}
        form="detached-file-upload"
        tabIndex={-1}
        className="sr-only"
        onChange={handleFileChange}
      />

      <div className="flex w-full min-w-0 items-center gap-3 sm:gap-5">
        <button
          type="button"
          disabled={isDisabled}
          className={cn(
            "flex size-16 shrink-0 items-center justify-center rounded-xl border border-dashed border-blue-200 bg-blue-50 text-blue-600 transition-colors sm:size-24",
            isDisabled
              ? "cursor-not-allowed opacity-60"
              : "cursor-pointer hover:bg-blue-100",
          )}
          onClick={openFilePicker}
          aria-label={
            multiple
              ? "Add attachments"
              : hasFile
                ? "Replace uploaded file"
                : "Upload file"
          }
          aria-busy={isUploading}
        >
          {isUploading ? (
            <LoaderCircle className="size-5 animate-spin" aria-hidden />
          ) : (
            <Upload className="size-5" aria-hidden />
          )}
        </button>

        <div className="min-w-0 w-full flex-1 space-y-1.5 text-xs sm:space-y-2 sm:text-sm">
          <p className="break-words">
            <span className="font-medium text-foreground">Format:</span>{" "}
            <span className="text-muted-foreground">{acceptedFormats}</span>
          </p>
          <p className="break-words">
            <span className="font-medium text-foreground">Size up to:</span>{" "}
            <span className="text-muted-foreground">
              {getSizeLabel(maxSize)}
            </span>
          </p>

          {!multiple && hasUploadValue(value) ? (
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <p
                className="min-w-0 flex-1 truncate text-xs font-medium text-foreground"
                title={getDisplayFileName(value)}
              >
                {getDisplayFileName(value)}
              </p>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={isDisabled}
                className={cn(
                  fileActionClassName,
                  "border-rose-200 bg-rose-50 text-destructive hover:bg-rose-100 hover:text-destructive",
                )}
                onClick={handleReset}
                aria-label={`Remove ${getDisplayFileName(value)}`}
              >
                <X className="size-3.5" aria-hidden />
                Remove
              </Button>
            </div>
          ) : null}

          {isUploading ? (
            <p className="text-xs text-muted-foreground">Uploading...</p>
          ) : null}
        </div>
      </div>

      {multiple && (existingItems.length > 0 || files.length > 0) ? (
        <div
          className={cn(
            "w-full min-w-0 gap-2",
            listClassName ?? "grid grid-cols-3 sm:grid-cols-4",
          )}
        >
          {existingItems.map((item) => (
            <DocumentItem
              key={item.id}
              src={item.src}
              fileName={item.fileName}
              alt={item.fileName}
              showView={false}
              onRemove={() => onRemoveExisting?.(item.id)}
              disabled={isDisabled}
              className={cn(
                "aspect-square h-auto w-full sm:h-auto sm:w-full",
                itemClassName,
              )}
            />
          ))}
          {files.map((file, index) => (
            <UploadedFileCard
              key={`${file.name}-${file.size}-${file.lastModified}`}
              file={file}
              disabled={isDisabled}
              onRemove={() => handleRemoveMultipleFile(index)}
              className={cn(
                "aspect-square h-auto w-full sm:h-auto sm:w-full",
                itemClassName,
              )}
            />
          ))}
        </div>
      ) : null}

      {displayError ? (
        <p className="text-xs font-medium text-destructive">{displayError}</p>
      ) : null}
    </div>
  );
}
