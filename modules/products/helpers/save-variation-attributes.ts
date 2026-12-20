import { toVariationAttributesPayload } from "@/modules/products/helpers/variation-attributes";
import type { ProductAttributeFormValues } from "@/modules/products/helpers/validation-schemas";
import {
  generateProductVariants,
  replaceProductVariationAttributes,
} from "@/services/products";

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
}) {
  const saved = await replaceProductVariationAttributes(
    productId,
    toVariationAttributesPayload(attributes),
  );

  assertSuccess(
    saved.status,
    saved.message,
    "Could not save variation attributes.",
  );

  const generated = await generateProductVariants(productId);

  assertSuccess(
    generated.status,
    generated.message,
    "Could not generate variations.",
  );

  return generated.data?.variants ?? [];
}
