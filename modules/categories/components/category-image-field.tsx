"use client";

import FileUpload from "@/components/common/file-upload";
import {
  CATEGORY_IMAGE_ACCEPT,
  CATEGORY_IMAGE_MAX_BYTES,
} from "@/modules/categories/helpers/category-image-file";
import type { CategoryImage } from "@/types/categories";

interface IProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
  existingImages: CategoryImage[];
  onRemoveExisting: (imageId: string) => void;
  disabled?: boolean;
  error?: string;
}

export default function CategoryImageField({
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
      accept={CATEGORY_IMAGE_ACCEPT}
      formatLabel="PNG, JPG"
      maxSize={CATEGORY_IMAGE_MAX_BYTES}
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
