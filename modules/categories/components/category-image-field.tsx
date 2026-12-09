"use client";

import DocumentItem from "@/components/common/document-item";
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
    <div className="min-w-0">
      <FileUpload
        multiple
        files={files}
        onFilesChange={onFilesChange}
        accept={CATEGORY_IMAGE_ACCEPT}
        formatLabel="PNG, JPG"
        maxSize={CATEGORY_IMAGE_MAX_BYTES}
        disabled={disabled}
        error={error}
      />
      {existingImages.length ? (
        <div className="mt-3 grid w-full min-w-0 grid-cols-3 gap-2 sm:grid-cols-4">
          {existingImages.map((image) => (
            <DocumentItem
              key={image.id}
              src={image.filePath}
              fileName={image.originalFileName}
              alt={image.originalFileName}
              showView={false}
              onRemove={() => onRemoveExisting(image.id)}
              disabled={disabled}
              className="aspect-square h-auto w-full sm:h-auto sm:w-full"
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
