import { getProductImageFileKey } from "@/modules/products/helpers/product-image-file";
import type {
  ProductAttributeFormValues,
  ProductDetailsFormValues,
} from "@/modules/products/helpers/validation-schemas";

export interface SavedProductDetails {
  name: string;
  categoryId: string;
  customerBuyUnitId: string;
  adSellUnitId: string;
  specHighlights: { label: string; value: string }[];
  imageIds: string[];
}

export interface SavedProductAttributes {
  name: string;
  values: {
    value: string;
    adjustmentAmount: number;
    adjustmentType: "extra" | "lower";
  }[];
}

export function toSavedProductDetails(
  values: Pick<
    ProductDetailsFormValues,
    "name" | "categoryId" | "customerBuyUnitId" | "adSellUnitId" | "specHighlights"
  >,
  imageIds: string[],
): SavedProductDetails {
  return {
    name: values.name.trim(),
    categoryId: values.categoryId,
    customerBuyUnitId: values.customerBuyUnitId,
    adSellUnitId: values.adSellUnitId,
    specHighlights: values.specHighlights.map((item) => ({
      label: item.label.trim(),
      value: item.value.trim(),
    })),
    imageIds: [...imageIds],
  };
}

export function toSavedProductAttributes(
  attributes: ProductAttributeFormValues[],
): SavedProductAttributes[] {
  return attributes.map((attribute) => ({
    name: attribute.name.trim(),
    values: attribute.values.map((item) => ({
      value: item.value.trim(),
      adjustmentAmount: Number(item.adjustmentAmount) || 0,
      adjustmentType: item.adjustmentType ?? "extra",
    })),
  }));
}

export function hasProductDetailsChanged({
  values,
  imageIds,
  removedImageIds,
  saved,
}: {
  values: ProductDetailsFormValues;
  imageIds: string[];
  removedImageIds: string[];
  saved: SavedProductDetails | null;
}) {
  if (!saved) return true;
  if (removedImageIds.length > 0) return true;
  if (values.productImages.some((file) => getProductImageFileKey(file))) {
    return true;
  }

  const current = toSavedProductDetails(values, imageIds);

  return JSON.stringify(current) !== JSON.stringify(saved);
}

export function hasProductAttributesChanged(
  attributes: ProductAttributeFormValues[],
  saved: SavedProductAttributes[] | null,
) {
  if (!saved) return true;

  return (
    JSON.stringify(toSavedProductAttributes(attributes)) !==
    JSON.stringify(saved)
  );
}
