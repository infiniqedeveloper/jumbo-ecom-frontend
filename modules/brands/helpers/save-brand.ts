import { getBrandImageFileKey } from "@/modules/brands/helpers/brand-image-file";
import type { BrandFormValues } from "@/modules/brands/helpers/validation-schemas";
import {
  bulkDeleteBrandImages,
  createBrand,
  updateBrand,
  uploadBrandImages,
} from "@/services/brands";

export interface BrandSaveProgress {
  id: string;
  name: string;
  deletedImageIds: string[];
  uploadedFileKeys: string[];
}

export interface SaveBrandInput {
  brandId?: string;
  savedName: string;
  values: BrandFormValues;
  imageIdsToDelete: string[];
  deletedImageIds: string[];
  uploadedFileKeys: string[];
  onProgress: (progress: BrandSaveProgress) => void;
}

function assertSuccess(status: boolean, message: string, fallback: string) {
  if (!status) {
    throw new Error(message || fallback);
  }
}

export async function saveBrand({
  brandId,
  savedName,
  values,
  imageIdsToDelete,
  deletedImageIds,
  uploadedFileKeys,
  onProgress,
}: SaveBrandInput) {
  const name = values.name.trim();
  const description = values.description.trim() || null;
  let id = brandId;
  let nextName = savedName;
  let nextDeletedImageIds = deletedImageIds;
  let nextUploadedFileKeys = uploadedFileKeys;

  if (!id) {
    const created = await createBrand({ name, description });

    assertSuccess(created.status, created.message, "Failed to create the brand.");

    id = created.data.id;
    nextName = created.data.name;
  } else {
    const updated = await updateBrand(id, {
      name,
      description,
    });

    assertSuccess(updated.status, updated.message, "Failed to update the brand.");

    nextName = name;
  }

  onProgress({
    id,
    name: nextName,
    deletedImageIds: nextDeletedImageIds,
    uploadedFileKeys: nextUploadedFileKeys,
  });

  const pendingFiles = values.images.filter(
    (file) => !nextUploadedFileKeys.includes(getBrandImageFileKey(file)),
  );

  if (pendingFiles.length > 0) {
    const uploaded = await uploadBrandImages(id, pendingFiles);

    assertSuccess(
      uploaded.status,
      uploaded.message,
      "Failed to upload the brand images.",
    );

    nextUploadedFileKeys = [
      ...nextUploadedFileKeys,
      ...pendingFiles.map(getBrandImageFileKey),
    ];
    onProgress({
      id,
      name: nextName,
      deletedImageIds: nextDeletedImageIds,
      uploadedFileKeys: nextUploadedFileKeys,
    });
  }

  const pendingDeleteIds = imageIdsToDelete.filter(
    (imageId) => !nextDeletedImageIds.includes(imageId),
  );

  if (pendingDeleteIds.length > 0) {
    const deleted = await bulkDeleteBrandImages(id, {
      imageIds: pendingDeleteIds,
    });

    assertSuccess(
      deleted.status,
      deleted.message,
      "Failed to remove the brand images.",
    );

    nextDeletedImageIds = [...nextDeletedImageIds, ...pendingDeleteIds];
    onProgress({
      id,
      name: nextName,
      deletedImageIds: nextDeletedImageIds,
      uploadedFileKeys: nextUploadedFileKeys,
    });
  }
}
