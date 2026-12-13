"use client";

import FileUpload from "@/components/common/file-upload";
import {
  PRODUCT_IMAGE_ACCEPT,
  PRODUCT_IMAGE_MAX_BYTES,
} from "@/modules/products/helpers/product-image-file";
import type { ProductImage } from "@/types/products";

interface IProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
  existingImages?: ProductImage[];
  onRemoveExisting?: (imageId: string) => void;
  disabled?: boolean;
  error?: string;
}

export default function ProductImageField({
  files,
  onFilesChange,
  existingImages = [],
  onRemoveExisting,
  disabled = false,
  error,
}: IProps) {
  return (
    <FileUpload
      multiple
      files={files}
      onFilesChange={onFilesChange}
      accept={PRODUCT_IMAGE_ACCEPT}
      formatLabel="PNG, JPG"
      maxSize={PRODUCT_IMAGE_MAX_BYTES}
      disabled={disabled}
      error={error}
      existingItems={existingImages.map((image) => ({
        id: image.id,
        src: image.filePath,
        fileName: image.originalFileName,
      }))}
      onRemoveExisting={onRemoveExisting}
      listClassName="flex flex-wrap"
      itemClassName="aspect-auto size-16 shrink-0 sm:size-24"
    />
  );
}
