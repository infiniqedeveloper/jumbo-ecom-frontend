"use client";

import FileUpload from "@/components/common/file-upload";
import {
  BANNER_IMAGE_ACCEPT,
  BANNER_IMAGE_MAX_BYTES,
  getBannerImageFileName,
} from "@/modules/banners/helpers/banner-image-file";

interface IProps {
  file: File | null;
  imageUrl: string;
  name: string;
  disabled?: boolean;
  error?: string;
  onFileChange: (file: File | null) => void;
  onRemoveExisting: () => void;
}

export default function BannerImageField({
  file,
  imageUrl,
  name,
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
      accept={BANNER_IMAGE_ACCEPT}
      formatLabel="PNG, JPG"
      maxSize={BANNER_IMAGE_MAX_BYTES}
      disabled={disabled}
      error={error}
      existingItems={
        !selectedFile && imageUrl.trim()
          ? [
              {
                id: "banner-image",
                src: imageUrl,
                fileName: getBannerImageFileName(imageUrl, name),
              },
            ]
          : []
      }
      onRemoveExisting={onRemoveExisting}
      listClassName="flex flex-wrap"
      itemClassName="aspect-auto h-16 w-28 shrink-0 sm:h-24 sm:w-40"
    />
  );
}
