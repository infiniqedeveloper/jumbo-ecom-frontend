import type { Product } from "@/types/products";

export function getProductImageSources(product: Product) {
  return (product.images ?? [])
    .filter((image) => image.isActive !== false)
    .map((image) => image.filePath.trim())
    .filter((filePath) => filePath.length > 0);
}
