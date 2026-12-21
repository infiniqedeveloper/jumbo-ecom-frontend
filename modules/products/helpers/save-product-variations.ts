import { saveVariationAttributeValueImages } from "@/modules/products/helpers/save-variation-attribute-value-images";
import { saveVariationAttributes } from "@/modules/products/helpers/save-variation-attributes";
import { syncVariantsToAttributes } from "@/modules/products/helpers/variation-attributes";
import type { ProductAttributeFormValues } from "@/modules/products/helpers/validation-schemas";
import { generateProductVariants } from "@/services/products";
import type { ProductVariant } from "@/types/products";

function assertSuccess(status: boolean, message: string, fallback: string) {
  if (!status) {
    throw new Error(message || fallback);
  }
}

export async function saveProductVariations({
  productId,
  attributes,
}: {
  productId: string;
  attributes: ProductAttributeFormValues[];
}): Promise<{
  variants: ProductVariant[];
}> {
  const savedAttributes = await saveVariationAttributes({
    productId,
    attributes,
  });

  await saveVariationAttributeValueImages({
    productId,
    attributes,
    savedAttributes,
  });

  const generated = await generateProductVariants(productId);

  assertSuccess(
    generated.status,
    generated.message,
    "Could not generate variations.",
  );

  return {
    variants: syncVariantsToAttributes({
      productId,
      attributes,
      variants: generated.data?.variants ?? [],
    }),
  };
}
