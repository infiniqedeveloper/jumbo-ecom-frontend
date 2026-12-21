import { toVariationAttributesPayload } from "@/modules/products/helpers/variation-attributes";
import type { ProductAttributeFormValues } from "@/modules/products/helpers/validation-schemas";
import {
  deleteProductVariationAttributes,
  replaceProductVariationAttributes,
} from "@/services/products";
import type { ProductVariationAttribute } from "@/types/products";

function assertSuccess(status: boolean, message: string, fallback: string) {
  if (!status) {
    throw new Error(message || fallback);
  }
}

export async function saveVariationAttributes({
  productId,
  attributes,
}: {
  productId: string;
  attributes: ProductAttributeFormValues[];
}): Promise<ProductVariationAttribute[]> {
  const saved = attributes.length
    ? await replaceProductVariationAttributes(
        productId,
        toVariationAttributesPayload(attributes),
      )
    : await deleteProductVariationAttributes(productId);

  assertSuccess(
    saved.status,
    saved.message,
    "Could not save variation attributes.",
  );

  return saved.data ?? [];
}
