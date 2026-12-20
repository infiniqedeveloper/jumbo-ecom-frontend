import type { ProductFilterListingPreviewAttribute } from "@/types/product-filter-configs";

export function toProductFilterListingPreviewAttributes(
  items: { attributeName: string; isActive: boolean }[],
  available: ProductFilterListingPreviewAttribute[],
): ProductFilterListingPreviewAttribute[] {
  const valuesByName = new Map(
    available.map((attribute) => [
      attribute.name.trim().toLowerCase(),
      attribute.values,
    ]),
  );

  return items.flatMap((item) => {
    if (!item.isActive) return [];

    const name = item.attributeName.trim();
    if (!name) return [];

    return [
      {
        name,
        values: valuesByName.get(name.toLowerCase()) ?? [],
      },
    ];
  });
}
