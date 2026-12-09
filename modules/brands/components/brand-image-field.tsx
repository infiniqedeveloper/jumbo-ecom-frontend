"use client";

import FileUpload from "@/components/common/file-upload";
import {
  BRAND_IMAGE_ACCEPT,
  BRAND_IMAGE_MAX_BYTES,
} from "@/modules/brands/helpers/brand-image-file";
import type { BrandImage } from "@/types/brands";

interface IProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
  existingImages: BrandImage[];
  onRemoveExisting: (imageId: string) => void;
  disabled?: boolean;
  error?: string;
}

export default function BrandImageField({
  files,
  onFilesChange,
  existingImages,
  onRemoveExisting,
  disabled = false,
  error,
}: IProps) {
  return (
    <FileUpload
      multiple
      files={files}
      onFilesChange={onFilesChange}
      accept={BRAND_IMAGE_ACCEPT}
      formatLabel="PNG, JPG"
      maxSize={BRAND_IMAGE_MAX_BYTES}
      disabled={disabled}
      error={error}
      existingItems={existingImages.map((image) => ({
        id: image.id,
        src: image.filePath,
        fileName: image.originalFileName,
      }))}
      onRemoveExisting={onRemoveExisting}
    />
  );
}
