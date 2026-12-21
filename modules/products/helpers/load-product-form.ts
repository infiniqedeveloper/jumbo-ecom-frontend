import {
  getActiveProductImages,
  getProductFormProgress,
  toProductAttributeFormValues,
  toProductDetailsFormValues,
  type ProductFormDetail,
} from "@/modules/products/helpers/product-form-values";
import { syncVariantsToAttributes } from "@/modules/products/helpers/variation-attributes";
import { getProduct } from "@/services/products";

export async function loadProductForm(
  productId: string,
): Promise<ProductFormDetail> {
  const productResponse = await getProduct(productId);

  if (!productResponse.status) {
    throw new Error(productResponse.message || "Could not load the product.");
  }

  const attributes = toProductAttributeFormValues(
    productResponse.data.variationAttributes ?? [],
  );
  const variants = syncVariantsToAttributes({
    productId,
    attributes,
    variants: productResponse.data.variants ?? [],
  });
  const progress = getProductFormProgress();

  return {
    details: toProductDetailsFormValues(productResponse.data),
    images: getActiveProductImages(productResponse.data.images),
    variations: {
      attributes,
      variants,
      unlockedIndex: progress.unlockedIndex,
    },
    unlockedIndex: 1,
  };
}
