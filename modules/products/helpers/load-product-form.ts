import {
  getActiveProductImages,
  getProductFormProgress,
  toProductAttributeFormValues,
  toProductDetailsFormValues,
  type ProductFormDetail,
} from "@/modules/products/helpers/product-form-values";
import {
  getProduct,
  getProductVariationAttributes,
  getProductVariants,
} from "@/services/products";

export async function loadProductForm(
  productId: string,
): Promise<ProductFormDetail> {
  const productResponse = await getProduct(productId);

  if (!productResponse.status) {
    throw new Error(productResponse.message || "Could not load the product.");
  }

  const [attributesResponse, variantsResponse] = await Promise.all([
    getProductVariationAttributes(productId).catch(() => null),
    getProductVariants(productId).catch(() => null),
  ]);

  const attributes = attributesResponse?.status
    ? (attributesResponse.data ?? [])
    : [];
  const variants = variantsResponse?.status ? (variantsResponse.data ?? []) : [];
  const progress = getProductFormProgress(attributes.length > 0, variants.length);

  return {
    details: toProductDetailsFormValues(productResponse.data),
    attributes: toProductAttributeFormValues(attributes),
    images: getActiveProductImages(productResponse.data.images),
    tab: progress.tab,
    unlockedIndex: progress.unlockedIndex,
  };
}
