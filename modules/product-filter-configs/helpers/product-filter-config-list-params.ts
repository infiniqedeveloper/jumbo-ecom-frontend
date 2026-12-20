import type { ProductFilterConfigStatusFilter } from "@/types/product-filter-configs";

export function toProductFilterConfigIsActive(
  status: ProductFilterConfigStatusFilter,
) {
  if (status === "active") return true;
  if (status === "inactive") return false;
  return undefined;
}
