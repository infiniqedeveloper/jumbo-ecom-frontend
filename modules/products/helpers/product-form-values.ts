import type { ProductFormTab } from "@/modules/products/components/product-form-tabs";
import type {
  ProductAttributeFormValues,
  ProductDetailsFormValues,
} from "@/modules/products/helpers/validation-schemas";
import type {
  Product,
  ProductFeatureHighlight,
  ProductImage,
  ProductSpecHighlight,
  ProductVariant,
  ProductVariationAttribute,
} from "@/types/products";

export interface ProductFormDetail {
  details: ProductDetailsFormValues;
  images: ProductImage[];
  variations: ProductFormVariations;
  unlockedIndex: number;
}

export interface ProductFormVariations {
  attributes: ProductAttributeFormValues[];
  variants: ProductVariant[];
  unlockedIndex: number;
}

export function toProductDetailsFormValues(
  product: Product,
): ProductDetailsFormValues {
  return {
    name: product.productName ?? "",
    categoryId: product.categoryId ?? "",
    brandId: product.brandId ?? "",
    customerBuyUnitId: product.customerBuyUnitId ?? "",
    adSellUnitId: product.adSellUnitId ?? "",
    conversionRate: product.conversionRate ?? null,
    rate: product.rate ?? null,
    mrp: product.mrp ?? null,
    shortDescription: product.shortDescription ?? "",
    description: product.description ?? "",
    returnRefundPolicy: product.returnRefundPolicy ?? "",
    productImages: [],
    specHighlights: [...(product.specHighlights ?? [])]
      .filter((item) => item.isActive !== false)
      .sort((left, right) => left.sortOrder - right.sortOrder)
      .map((item) => ({
        id: item.id,
        label: item.label,
        value: item.value,
      })),
    featureHighlights: toFeatureHighlightFormValues(
      product.featureHighlights ?? [],
    ),
    removedFeatureHighlightIds: [],
  };
}

export function toProductAttributeFormValues(
  attributes: ProductVariationAttribute[],
): ProductAttributeFormValues[] {
  return [...attributes]
      .filter((attribute) => attribute.isActive !== false)
      .sort((left, right) => left.sortOrder - right.sortOrder)
      .map((attribute) => ({
        name: attribute.name,
        values: [...(attribute.values ?? [])]
          .filter((item) => item.isActive !== false)
          .sort((left, right) => left.sortOrder - right.sortOrder)
          .map((item) => ({
            value: item.value,
            hintText: item.hintText ?? "",
            adjustmentAmount: Number(item.adjustmentAmount) || 0,
            adjustmentType: item.adjustmentType === "lower" ? "lower" : "extra",
            isNew: false,
            id: item.id,
            imageId: item.image?.id ?? null,
            imageUrl: item.image?.filePath ?? "",
            imageFile: null,
            removeImage: false,
          })),
      }));
}

export function toFeatureHighlightFormValues(
  features: ProductFeatureHighlight[],
) {
  return [...features]
    .filter((item) => item.isActive !== false)
    .sort((left, right) => left.sortOrder - right.sortOrder)
    .map((item) => ({
      id: item.id,
      shortTitle: item.shortTitle,
      shortDescription: item.shortDescription,
      icon: null,
      iconUrl: item.icon ?? "",
    }));
}

export function toSpecHighlightFormValues(specs: ProductSpecHighlight[]) {
  return [...specs]
    .filter((item) => item.isActive !== false)
    .sort((left, right) => left.sortOrder - right.sortOrder)
    .map((item) => ({
      id: item.id,
      label: item.label,
      value: item.value,
    }));
}

export function getActiveProductImages(images: ProductImage[] | undefined) {
  return (images ?? []).filter((image) => image.isActive !== false);
}

export function getProductFormProgress(): {
  tab: ProductFormTab;
  unlockedIndex: number;
} {
  return { tab: "variations", unlockedIndex: 1 };
}
