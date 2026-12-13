import { getProductImageFileKey } from "@/modules/products/helpers/product-image-file";
import type { ProductDetailsFormValues } from "@/modules/products/helpers/validation-schemas";
import {
  createProduct,
  deleteProductImage,
  updateProduct,
  uploadProductImages,
} from "@/services/products";

export interface ProductSaveProgress {
  id: string;
  uploadedFileKeys: string[];
}

export interface SaveProductInput {
  values: ProductDetailsFormValues;
  progress: ProductSaveProgress | null;
  removedImageIds?: string[];
  onProgress: (progress: ProductSaveProgress) => void;
}

function assertSuccess(status: boolean, message: string, fallback: string) {
  if (!status) {
    throw new Error(message || fallback);
  }
}

export async function saveProduct({
  values,
  progress,
  removedImageIds = [],
  onProgress,
}: SaveProductInput) {
  let id = progress?.id;
  let uploadedFileKeys = progress?.uploadedFileKeys ?? [];
  const specHighlights = values.specHighlights.map((item, index) => ({
    label: item.label.trim(),
    value: item.value.trim(),
    sortOrder: index,
  }));
  const payload = {
    productName: values.name.trim(),
    categoryId: values.categoryId,
    ...(values.customerBuyUnitId
      ? { customerBuyUnitId: values.customerBuyUnitId }
      : {}),
    ...(values.adSellUnitId ? { adSellUnitId: values.adSellUnitId } : {}),
    specHighlights,
  };

  if (!id) {
    const created = await createProduct(payload);

    assertSuccess(
      created.status,
      created.message,
      "Could not create the product.",
    );
    id = created.data.id;
    onProgress({ id, uploadedFileKeys });
  } else {
    const updated = await updateProduct(id, payload);

    assertSuccess(
      updated.status,
      updated.message,
      "Could not update the product.",
    );
  }

  for (const imageId of removedImageIds) {
    const deleted = await deleteProductImage(id, imageId);
    assertSuccess(
      deleted.status,
      deleted.message,
      "Could not remove a product image.",
    );
  }

  const pendingFiles = values.productImages.filter(
    (file) => !uploadedFileKeys.includes(getProductImageFileKey(file)),
  );

  if (pendingFiles.length > 0) {
    const uploaded = await uploadProductImages(id, pendingFiles);

    assertSuccess(
      uploaded.status,
      uploaded.message,
      "Could not upload product images.",
    );
    uploadedFileKeys = [
      ...uploadedFileKeys,
      ...pendingFiles.map(getProductImageFileKey),
    ];
    onProgress({ id, uploadedFileKeys });
  }

  return id;
}
