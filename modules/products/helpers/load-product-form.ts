import {
  getActiveProductImages,
  toProductDetailsFormValues,
  type ProductFormDetail,
} from "@/modules/products/helpers/product-form-values";
import { getProduct } from "@/services/products";

export async function loadProductForm(
  productId: string,
): Promise<ProductFormDetail> {
  const productResponse = await getProduct(productId);

  if (!productResponse.status) {
    throw new Error(productResponse.message || "Could not load the product.");
  }

  return {
    details: toProductDetailsFormValues(productResponse.data),
    images: getActiveProductImages(productResponse.data.images),
    unlockedIndex: 1,
  };
}
