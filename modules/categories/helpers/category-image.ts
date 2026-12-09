import type { Category } from "@/types/categories";

export function getCategoryImageSources(category: Category) {
  return category.images
    .map((image) => image.filePath.trim())
    .filter((filePath) => filePath.length > 0);
}
