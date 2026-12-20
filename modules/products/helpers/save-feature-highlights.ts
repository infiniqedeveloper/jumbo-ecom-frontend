import type { ProductDetailsFormValues } from "@/modules/products/helpers/validation-schemas";
import {
  replaceProductFeatureHighlights,
  uploadProductFeatureHighlightIcons,
} from "@/services/products";
import type {
  ProductFeatureHighlight,
  ProductFeatureHighlightIconAssignment,
} from "@/types/products";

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
  const icons: File[] = [];
  const assignments: ProductFeatureHighlightIconAssignment[] = [];

  for (const [index, item] of values.featureHighlights.entries()) {
    if (!(item.icon instanceof File)) continue;

    const savedItem = findSavedFeature(saved, item, index);

    if (!savedItem) {
      throw new Error("Could not upload a feature highlight icon.");
    }

    assignments.push({ id: savedItem.id, fileIndex: icons.length });
    icons.push(item.icon);
  }

  if (icons.length === 0) return;

  const uploaded = await uploadProductFeatureHighlightIcons(
    productId,
    icons,
    assignments,
  );

  assertSuccess(
    uploaded.status,
    uploaded.message,
    "Could not upload feature highlight icons.",
  );
}
