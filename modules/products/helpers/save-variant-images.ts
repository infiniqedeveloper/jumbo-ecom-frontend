import {
  deleteProductVariantImages,
  uploadProductVariantImages,
} from "@/services/products";
import type { ProductVariantImage } from "@/types/products";

function assertSuccess(status: boolean, message: string, fallback: string) {
  if (!status) {
    throw new Error(message || fallback);
  }
}

export async function saveProductVariantImages({
  productId,
  filesByVariantId,
  removedImageIds,
}: {
  productId: string;
  filesByVariantId: Record<string, File[]>;
  removedImageIds: string[];
}): Promise<ProductVariantImage[]> {
  if (removedImageIds.length > 0) {
    const deleted = await deleteProductVariantImages(
      productId,
      removedImageIds,
    );

    assertSuccess(
      deleted.status,
      deleted.message,
      "Could not remove variant images.",
    );
  }

  const images: File[] = [];
  const assignments: { variantId: string; fileIndex: number }[] = [];

  Object.entries(filesByVariantId).forEach(([variantId, files]) => {
    files.forEach((file) => {
      assignments.push({ variantId, fileIndex: images.length });
      images.push(file);
    });
  });

  if (images.length === 0) return [];

  const uploaded = await uploadProductVariantImages(
    productId,
    images,
    assignments,
  );

  assertSuccess(
    uploaded.status,
    uploaded.message,
    "Could not upload variant images.",
  );

  return uploaded.data ?? [];
}
