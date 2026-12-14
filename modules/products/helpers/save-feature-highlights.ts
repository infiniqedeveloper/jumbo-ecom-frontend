import type { ProductDetailsFormValues } from "@/modules/products/helpers/validation-schemas";
import {
  createProductFeatureHighlight,
  deleteProductFeatureHighlight,
  updateProductFeatureHighlight,
} from "@/services/products";

function assertSuccess(status: boolean, message: string, fallback: string) {
  if (!status) {
    throw new Error(message || fallback);
  }
}

export async function saveProductFeatureHighlights(
  productId: string,
  values: ProductDetailsFormValues,
) {
  for (const id of values.removedFeatureHighlightIds) {
    const deleted = await deleteProductFeatureHighlight(productId, id);

    assertSuccess(
      deleted.status,
      deleted.message,
      "Could not remove a feature highlight.",
    );
  }

  for (const [index, item] of values.featureHighlights.entries()) {
    const shortTitle = item.shortTitle.trim();
    const shortDescription = item.shortDescription.trim();

    if (!item.id) {
      if (!(item.icon instanceof File)) {
        throw new Error("Feature highlight icon is required.");
      }

      const created = await createProductFeatureHighlight(productId, {
        icon: item.icon,
        shortTitle,
        shortDescription,
        sortOrder: index,
      });

      assertSuccess(
        created.status,
        created.message,
        "Could not create a feature highlight.",
      );
      continue;
    }

    const updated = await updateProductFeatureHighlight(productId, item.id, {
      shortTitle,
      shortDescription,
      sortOrder: index,
      ...(item.icon instanceof File ? { icon: item.icon } : {}),
    });

    assertSuccess(
      updated.status,
      updated.message,
      "Could not update a feature highlight.",
    );
  }
}
