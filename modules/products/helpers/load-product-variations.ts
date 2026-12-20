import {
  getProductFormProgress,
  toProductAttributeFormValues,
  type ProductFormVariations,
} from "@/modules/products/helpers/product-form-values";
import { getActiveVariantImages } from "@/modules/products/helpers/variation-attributes";
import {
  getProductVariationAttributes,
  getProductVariants,
} from "@/services/products";

export async function loadProductVariations(
  productId: string,
): Promise<ProductFormVariations> {
  const [attributesResponse, variantsResponse] = await Promise.all([
    getProductVariationAttributes(productId),
    getProductVariants(productId),
  ]);

  if (!attributesResponse.status) {
    throw new Error(
      attributesResponse.message || "Could not load variation attributes.",
    );
  }

  if (!variantsResponse.status) {
    throw new Error(variantsResponse.message || "Could not load variations.");
  }

  const attributes = attributesResponse.data ?? [];
  const variants = variantsResponse.data ?? [];
  const variantImages = getActiveVariantImages(variants);
  const progress = getProductFormProgress(
    attributes.length > 0,
    variants.length,
  );

  return {
    attributes: toProductAttributeFormValues(attributes),
    variants,
    variantImages,
    unlockedIndex: progress.unlockedIndex,
  };
}
