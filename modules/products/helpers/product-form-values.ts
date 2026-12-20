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
  ProductVariantImage,
  ProductVariationAttribute,
} from "@/types/products";

export interface ProductFormDetail {
  details: ProductDetailsFormValues;
  images: ProductImage[];
  unlockedIndex: number;
}

export interface ProductFormVariations {
  attributes: ProductAttributeFormValues[];
  variants: ProductVariant[];
  variantImages: ProductVariantImage[];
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
            adjustmentAmount: Number(item.adjustmentAmount) || 0,
            adjustmentType: item.adjustmentType,
            isNew: false,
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

export function getProductFormProgress(
  hasAttributes: boolean,
  variantCount: number,
): { tab: ProductFormTab; unlockedIndex: number } {
  if (variantCount > 0) {
    return { tab: "conversion", unlockedIndex: 2 };
  }

  if (hasAttributes) {
    return { tab: "variations", unlockedIndex: 1 };
  }

  return { tab: "variations", unlockedIndex: 1 };
}
