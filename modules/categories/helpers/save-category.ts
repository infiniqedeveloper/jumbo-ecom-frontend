import { getCategoryImageFileKey } from "@/modules/categories/helpers/category-image-file";
import type { CategoryFormValues } from "@/modules/categories/helpers/validation-schemas";
import {
  bulkDeleteCategoryImages,
  createCategory,
  updateCategory,
  uploadCategoryImages,
} from "@/services/categories";

export interface CategorySaveProgress {
  id: string;
  name: string;
  deletedImageIds: string[];
  uploadedFileKeys: string[];
}

export interface SaveCategoryInput {
  categoryId?: string;
  savedName: string;
  values: CategoryFormValues;
  imageIdsToDelete: string[];
  deletedImageIds: string[];
  uploadedFileKeys: string[];
  onProgress: (progress: CategorySaveProgress) => void;
}

function assertSuccess(status: boolean, message: string, fallback: string) {
  if (!status) {
    throw new Error(message || fallback);
  }
}

export async function saveCategory({
  categoryId,
  savedName,
  values,
  imageIdsToDelete,
  deletedImageIds,
  uploadedFileKeys,
  onProgress,
}: SaveCategoryInput) {
  const name = values.name.trim();
  const description = values.description.trim() || null;
  const isComingSoon = Boolean(values.isComingSoon);
  let id = categoryId;
  let nextName = savedName;
  let nextDeletedImageIds = deletedImageIds;
  let nextUploadedFileKeys = uploadedFileKeys;

  if (!id) {
    const created = await createCategory({ name, description, isComingSoon });

    assertSuccess(
      created.status,
      created.message,
      "Failed to create the category.",
    );

    id = created.data.id;
    nextName = created.data.name;
  } else {
    const updated = await updateCategory(id, {
      name,
      description,
      isComingSoon,
    });

    assertSuccess(
      updated.status,
      updated.message,
      "Failed to update the category.",
    );

    nextName = name;
  }

  onProgress({
    id,
    name: nextName,
    deletedImageIds: nextDeletedImageIds,
    uploadedFileKeys: nextUploadedFileKeys,
  });

  const pendingFiles = values.images.filter(
    (file) => !nextUploadedFileKeys.includes(getCategoryImageFileKey(file)),
  );

  if (pendingFiles.length > 0) {
    const uploaded = await uploadCategoryImages(id, pendingFiles);

    assertSuccess(
      uploaded.status,
      uploaded.message,
      "Failed to upload the category images.",
    );

    nextUploadedFileKeys = [
      ...nextUploadedFileKeys,
      ...pendingFiles.map(getCategoryImageFileKey),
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
    const deleted = await bulkDeleteCategoryImages(id, {
      imageIds: pendingDeleteIds,
    });

    assertSuccess(
      deleted.status,
      deleted.message,
      "Failed to remove the category images.",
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
