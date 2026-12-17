import type { ProductDetailsFormValues } from "@/modules/products/helpers/validation-schemas";
import {
  replaceProductFeatureHighlights,
  updateProductFeatureHighlight,
} from "@/services/products";
import type { ProductFeatureHighlight } from "@/types/products";

function assertSuccess(status: boolean, message: string, fallback: string) {
  if (!status) {
    throw new Error(message || fallback);
  }
}

function findSavedFeature(
  saved: ProductFeatureHighlight[],
  item: ProductDetailsFormValues["featureHighlights"][number],
  index: number,
) {
  if (item.id) {
    return saved.find((row) => row.id === item.id);
  }

  return saved.find((row) => row.sortOrder === index);
}

export async function saveProductFeatureHighlights(
  productId: string,
  values: ProductDetailsFormValues,
) {
  const replaced = await replaceProductFeatureHighlights(productId, {
    items: values.featureHighlights.map((item, index) => ({
      ...(item.id ? { id: item.id } : {}),
      shortTitle: item.shortTitle.trim(),
      shortDescription: item.shortDescription.trim(),
      sortOrder: index,
    })),
  });

  assertSuccess(
    replaced.status,
    replaced.message,
    "Could not save feature highlights.",
  );

  const saved = replaced.data ?? [];

  for (const [index, item] of values.featureHighlights.entries()) {
    if (!(item.icon instanceof File)) continue;

    const savedItem = findSavedFeature(saved, item, index);

    if (!savedItem) {
      throw new Error("Could not upload a feature highlight icon.");
    }

    const updated = await updateProductFeatureHighlight(
      productId,
      savedItem.id,
      {
        shortTitle: item.shortTitle.trim(),
        shortDescription: item.shortDescription.trim(),
        sortOrder: index,
        icon: item.icon,
      },
    );

    assertSuccess(
      updated.status,
      updated.message,
      "Could not upload a feature highlight icon.",
    );
  }
}
