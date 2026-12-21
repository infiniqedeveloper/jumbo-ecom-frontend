"use client";

import FileUpload from "@/components/common/file-upload";
import {
  PRODUCT_IMAGE_ACCEPT,
  PRODUCT_IMAGE_MAX_BYTES,
} from "@/modules/products/helpers/product-image-file";

interface IProps {
  file: File | null;
  imageUrl: string;
  value: string;
  disabled?: boolean;
  error?: string;
  onFileChange: (file: File | null) => void;
  onRemoveExisting: () => void;
}

export default function ProductVariationValueImage({
  file,
  imageUrl,
  value,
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
        !selectedFile && imageUrl.trim()
          ? [
              {
                id: "attribute-value-image",
                src: imageUrl,
                fileName: value.trim() || "value-image",
              },
            ]
          : []
      }
      onRemoveExisting={onRemoveExisting}
      className="w-full min-w-0"
      listClassName="flex flex-wrap"
      itemClassName="aspect-auto size-16 shrink-0 sm:size-24"
    />
  );
}
