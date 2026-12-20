import type { ProductAttributeFormValues } from "@/modules/products/helpers/validation-schemas";
import type {
  CreateProductVariationAttributesRequest,
  ProductVariant,
  ProductVariantImage,
  ProductVariantOption,
} from "@/types/products";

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

export function getVariantSignature(
  options: Pick<ProductVariantOption, "attributeName" | "value">[],
) {
  return options
    .map(
      (option) =>
        `${option.attributeName.trim().toLowerCase()}=${option.value.trim().toLowerCase()}`,
    )
    .sort()
    .join("|");
}

function cartesianAttributeValues(attributes: ProductAttributeFormValues[]) {
  return attributes.reduce<
    {
      attributeName: string;
      value: string;
      adjustmentType: "extra" | "lower";
      adjustmentAmount: number;
    }[][]
  >(
    (combos, attribute) =>
      combos.flatMap((combo) =>
        attribute.values
          .filter((item) => item.value.trim())
          .map((item) => [
            ...combo,
            {
              attributeName: attribute.name.trim(),
              value: item.value.trim(),
              adjustmentType: item.adjustmentType ?? "extra",
              adjustmentAmount: Number(item.adjustmentAmount) || 0,
            },
          ]),
      ),
    [[]],
  );
}

export function buildLocalProductVariants({
  productId,
  attributes,
  existingVariants,
}: {
  productId: string;
  attributes: ProductAttributeFormValues[];
  existingVariants: ProductVariant[];
}): ProductVariant[] {
  const existingBySignature = new Map(
    existingVariants
      .filter((variant) => !variant.isRemoved)
      .map((variant) => [getVariantSignature(variant.options), variant]),
  );
  const now = new Date().toISOString();

  return cartesianAttributeValues(attributes).map((combo) => {
    const options: ProductVariantOption[] = combo.map((item) => ({
      attributeId: "",
      attributeName: item.attributeName,
      attributeValueId: "",
      value: item.value,
      adjustmentType: item.adjustmentType,
      adjustmentAmount: item.adjustmentAmount,
    }));
    const signature = getVariantSignature(options);
    const existing = existingBySignature.get(signature);
    const labels = combo.map((item) => item.value);
    const computedPriceAdjustment = combo.reduce((total, item) => {
      return item.adjustmentType === "lower"
        ? total - item.adjustmentAmount
        : total + item.adjustmentAmount;
    }, 0);

    if (existing) {
      return {
        ...existing,
        name: labels.join(" · ") || existing.name,
        options,
        computedPriceAdjustment,
        isRemoved: false,
      };
    }

    return {
      id: `local:${signature}`,
      productId,
      name: labels.join(" · "),
      options,
      sku: "",
      isActive: false,
      isNew: true,
      isRemoved: false,
      orderCount: 0,
      computedPriceAdjustment,
      priceAdjustmentOverride: null,
      imageCount: 0,
      images: [],
      createdBy: null,
      updatedBy: null,
      createdAt: now,
      updatedAt: now,
    };
  });
}

export function remapVariantFileAssignments({
  filesByVariantId,
  localVariants,
  savedVariants,
}: {
  filesByVariantId: Record<string, File[]>;
  localVariants: ProductVariant[];
  savedVariants: ProductVariant[];
}) {
  const savedBySignature = new Map(
    savedVariants.map((variant) => [
      getVariantSignature(variant.options),
      variant,
    ]),
  );
  const remapped: Record<string, File[]> = {};

  for (const variant of localVariants) {
    const files = filesByVariantId[variant.id] ?? [];
    if (!files.length) continue;

    const saved = savedBySignature.get(getVariantSignature(variant.options));
    if (!saved) {
      throw new Error("Could not match a variant for image upload.");
    }

    remapped[saved.id] = files;
  }

  return remapped;
}

export function getActiveVariantImages(variants: ProductVariant[]) {
  return variants.flatMap((variant) =>
    (variant.images ?? []).filter((image) => image.isActive !== false),
  );
}

export function applyVariantImageChanges({
  variants,
  uploadedImages,
  removedImageIds,
}: {
  variants: ProductVariant[];
  uploadedImages: ProductVariantImage[];
  removedImageIds: string[];
}): ProductVariant[] {
  const removed = new Set(removedImageIds);

  return variants.map((variant) => {
    const kept = (variant.images ?? []).filter(
      (image) => image.isActive !== false && !removed.has(image.id),
    );
    const uploaded = uploadedImages.filter(
      (image) => image.variantId === variant.id && image.isActive !== false,
    );
    const images = [...kept, ...uploaded];

    return {
      ...variant,
      images,
      imageCount: images.length,
    };
  });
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
