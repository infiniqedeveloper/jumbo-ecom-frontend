import type { Brand } from "@/types/brands";

export function getBrandImageSources(brand: Brand) {
  return brand.images
    .map((image) => image.filePath.trim())
    .filter((filePath) => filePath.length > 0);
}
