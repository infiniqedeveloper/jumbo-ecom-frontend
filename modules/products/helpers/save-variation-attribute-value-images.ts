import type { ProductAttributeFormValues } from "@/modules/products/helpers/validation-schemas";
import {
  deleteProductVariationAttributeValueImages,
  uploadProductVariationAttributeValueImages,
} from "@/services/products";
import type { ProductVariationAttribute } from "@/types/products";

function assertSuccess(status: boolean, message: string, fallback: string) {
  if (!status) {
    throw new Error(message || fallback);
  }
}

function valueKey(attributeName: string, value: string) {
  return `${attributeName.trim().toLowerCase()}::${value.trim().toLowerCase()}`;
}

export async function saveVariationAttributeValueImages({
  productId,
  attributes,
  savedAttributes,
}: {
  productId: string;
  attributes: ProductAttributeFormValues[];
  savedAttributes: ProductVariationAttribute[];
}): Promise<void> {
  const savedByKey = new Map<string, string>();

  savedAttributes.forEach((attribute) => {
    (attribute.values ?? []).forEach((item) => {
      savedByKey.set(valueKey(attribute.name, item.value), item.id);
    });
  });

  const removedImageIds = attributes.flatMap((attribute) =>
    attribute.values.flatMap((item) =>
      item.removeImage && item.imageId && !(item.imageFile instanceof File)
        ? [item.imageId]
        : [],
    ),
  );

  if (removedImageIds.length > 0) {
    const deleted = await deleteProductVariationAttributeValueImages(
      productId,
      removedImageIds,
    );

    assertSuccess(
      deleted.status,
      deleted.message,
      "Could not remove attribute value images.",
    );
  }

  const images: File[] = [];
  const assignments: { attributeValueId: string; fileIndex: number }[] = [];

  attributes.forEach((attribute) => {
    attribute.values.forEach((item) => {
      if (!(item.imageFile instanceof File)) return;

      const attributeValueId = savedByKey.get(
        valueKey(attribute.name, item.value),
      );
      if (!attributeValueId) {
        throw new Error("Could not match an attribute value for image upload.");
      }

      assignments.push({
        attributeValueId,
        fileIndex: images.length,
      });
      images.push(item.imageFile);
    });
  });

  if (images.length === 0) return;

  const uploaded = await uploadProductVariationAttributeValueImages(
    productId,
    images,
    assignments,
  );

  assertSuccess(
    uploaded.status,
    uploaded.message,
    "Could not upload attribute value images.",
  );
}
