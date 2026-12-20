import {
  createProductFilterConfig,
  updateProductFilterConfig,
} from "@/services/product-filter-configs";
import type { ProductFilterConfigFormValues } from "@/modules/product-filter-configs/helpers/validation-schemas";

export async function saveProductFilterConfig({
  configId,
  values,
}: {
  configId?: string;
  values: ProductFilterConfigFormValues;
}) {
  const items = values.items.map((item, index) => ({
    attributeName: item.attributeName,
    sortOrder: index,
    isActive: item.isActive,
  }));

  if (configId) {
    return updateProductFilterConfig({
      id: configId,
      payload: { items },
    });
  }

  return createProductFilterConfig({
    scopeType: values.scopeType,
    ...(values.scopeType === "category"
      ? { categoryId: values.categoryId }
      : { brandId: values.brandId }),
    items,
  });
}
