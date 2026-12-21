import { getProductImageFileKey } from "@/modules/products/helpers/product-image-file";
import {
  toOptionalNumber,
  toOptionalRichText,
  toOptionalText,
} from "@/modules/products/helpers/product-text";
import { needsProductConversionRate } from "@/modules/products/helpers/product-units";
import type {
  ProductAttributeFormValues,
  ProductDetailsFormValues,
} from "@/modules/products/helpers/validation-schemas";

export interface SavedProductDetails {
  name: string;
  categoryId: string;
  brandId: string;
  customerBuyUnitId: string;
  adSellUnitId: string;
  conversionRate: number | null;
  rate: number | null;
  mrp: number | null;
  shortDescription: string;
  description: string;
  returnRefundPolicy: string;
  specHighlights: { label: string; value: string }[];
  featureHighlights: {
    id: string;
    shortTitle: string;
    shortDescription: string;
    iconUrl: string;
    iconKey: string;
  }[];
  removedFeatureHighlightIds: string[];
  imageIds: string[];
}

export interface SavedProductAttributes {
  name: string;
  values: {
    value: string;
    hintText: string;
    adjustmentAmount: number;
    adjustmentType: "extra" | "lower";
    imageId: string;
    imageUrl: string;
    imageKey: string;
    removeImage: boolean;
  }[];
}

export function toSavedProductDetails(
  values: Pick<
    ProductDetailsFormValues,
    | "name"
    | "categoryId"
    | "brandId"
    | "customerBuyUnitId"
    | "adSellUnitId"
    | "conversionRate"
    | "rate"
    | "mrp"
    | "shortDescription"
    | "description"
    | "returnRefundPolicy"
    | "specHighlights"
    | "featureHighlights"
    | "removedFeatureHighlightIds"
  >,
  imageIds: string[],
): SavedProductDetails {
  return {
    name: values.name.trim(),
    categoryId: values.categoryId,
    brandId: values.brandId,
    customerBuyUnitId: values.customerBuyUnitId,
    adSellUnitId: values.adSellUnitId,
    conversionRate: needsProductConversionRate(
      values.customerBuyUnitId,
      values.adSellUnitId,
    )
      ? toOptionalNumber(values.conversionRate)
      : null,
    rate: toOptionalNumber(values.rate),
    mrp: toOptionalNumber(values.mrp),
    shortDescription: toOptionalText(values.shortDescription) ?? "",
    description: toOptionalRichText(values.description) ?? "",
    returnRefundPolicy: toOptionalRichText(values.returnRefundPolicy) ?? "",
    specHighlights: values.specHighlights.map((item) => ({
      label: item.label.trim(),
      value: item.value.trim(),
    })),
    featureHighlights: values.featureHighlights.map((item) => ({
      id: item.id ?? "",
      shortTitle: item.shortTitle.trim(),
      shortDescription: item.shortDescription.trim(),
      iconUrl: item.iconUrl,
      iconKey:
        item.icon instanceof File ? getProductImageFileKey(item.icon) : "",
    })),
    removedFeatureHighlightIds: [...values.removedFeatureHighlightIds],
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
      hintText: (item.hintText ?? "").trim(),
      adjustmentAmount: Number(item.adjustmentAmount) || 0,
      adjustmentType: item.adjustmentType ?? "extra",
      imageId: item.imageId ?? "",
      imageUrl: item.imageUrl ?? "",
      imageKey:
        item.imageFile instanceof File
          ? getProductImageFileKey(item.imageFile)
          : "",
      removeImage: Boolean(item.removeImage),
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
