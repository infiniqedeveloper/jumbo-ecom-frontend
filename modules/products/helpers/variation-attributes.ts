import type { ProductAttributeFormValues } from "@/modules/products/helpers/validation-schemas";
import type { CreateProductVariationAttributesRequest } from "@/types/products";

export function countVariantCombinations(
  attributes: ProductAttributeFormValues[],
) {
  const counts = attributes
    .map(
      (attribute) =>
        attribute.values.filter((item) => item.value.trim()).length,
    )
    .filter((count) => count > 0);

  if (!counts.length) return 0;

  return counts.reduce((total, count) => total * count, 1);
}

export function getVariationSummary(
  attributes: ProductAttributeFormValues[],
) {
  const named = attributes
    .map((attribute) => ({
      name: attribute.name.trim() || "Attribute",
      count: attribute.values.filter((item) => item.value.trim()).length,
    }))
    .filter((attribute) => attribute.count > 0);
  const combinations = countVariantCombinations(attributes);

  if (!named.length) {
    return "Add an attribute and its values to create variations.";
  }

  const detail = named
    .map(
      (attribute) =>
        `${attribute.name} has ${attribute.count} ${attribute.count === 1 ? "value" : "values"}`,
    )
    .join(" and ");

  return `${detail} → ${combinations} ${combinations === 1 ? "combination" : "combinations"}.`;
}

export function toVariationAttributesPayload(
  attributes: ProductAttributeFormValues[],
): CreateProductVariationAttributesRequest {
  return {
    attributes: attributes.map((attribute) => ({
      name: attribute.name.trim(),
      values: attribute.values.map((item) => ({
        value: item.value.trim(),
        adjustmentType: item.adjustmentType ?? "extra",
        adjustmentAmount: Number(item.adjustmentAmount) || 0,
      })),
    })),
  };
}
