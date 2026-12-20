"use client";

import FileUpload from "@/components/common/file-upload";
import {
  getFeatureIconFileName,
  PRODUCT_IMAGE_ACCEPT,
  PRODUCT_IMAGE_MAX_BYTES,
} from "@/modules/products/helpers/product-image-file";

interface IProps {
  file: File | null;
  iconUrl: string;
  title: string;
  disabled?: boolean;
  error?: string;
  onFileChange: (file: File | null) => void;
  onRemoveExisting: () => void;
}

export default function ProductFeatureIconField({
  file,
  iconUrl,
  title,
  disabled = false,
  error,
  onFileChange,
  onRemoveExisting,
}: IProps) {
  const selectedFile = file instanceof File ? file : null;

  return (
    <FileUpload
      multiple
      files={selectedFile ? [selectedFile] : []}
      onFilesChange={(next) => onFileChange(next.at(-1) ?? null)}
      accept={PRODUCT_IMAGE_ACCEPT}
      formatLabel="PNG, JPG"
      maxSize={PRODUCT_IMAGE_MAX_BYTES}
      disabled={disabled}
      error={error}
      existingItems={
        !selectedFile && iconUrl.trim()
          ? [
              {
                id: "feature-icon",
                src: iconUrl,
                fileName: getFeatureIconFileName(iconUrl, title),
              },
            ]
          : []
      }
      onRemoveExisting={onRemoveExisting}
      listClassName="flex flex-wrap"
      itemClassName="aspect-auto size-16 shrink-0 sm:size-24"
    />
  );
}
